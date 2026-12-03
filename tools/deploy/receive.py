#!/usr/bin/python3 -I

import fcntl
import hashlib
import os
from pathlib import Path, PurePosixPath
import re
import shutil
import sys
import tarfile
import tempfile


ROOT = Path("/srv/dictator.bot/deploy")
RELEASE = re.compile(r"[0-9a-f]{40}-[0-9a-f]{12}")
MAX_ARCHIVE_BYTES = 128 * 1024**2
MAX_SITE_BYTES = 512 * 1024**2
MAX_FILES = 10_000


def unpack(source, staging):
    destination = staging / "site"
    destination.mkdir()
    digest = hashlib.sha256()

    with tempfile.TemporaryFile(dir=staging) as archive:
        size = 0
        while chunk := source.read(1024**2):
            size += len(chunk)
            if size > MAX_ARCHIVE_BYTES:
                raise ValueError("Archive exceeds the upload limit")
            digest.update(chunk)
            archive.write(chunk)
        archive.seek(0)

        total = 0
        with tarfile.open(fileobj=archive, mode="r|gz") as bundle:
            for count, member in enumerate(bundle, start=1):
                path = PurePosixPath(member.name)
                if (
                    not path.parts
                    or path.is_absolute()
                    or any(part.startswith(".") for part in path.parts)
                    or not (member.isdir() or member.isreg())
                ):
                    raise ValueError("Archive contains an unsupported path or file type")

                total += member.size
                if count > MAX_FILES or total > MAX_SITE_BYTES:
                    raise ValueError("Archive exceeds the extracted size or file count limit")

                mode = 0o755 if member.isdir() else 0o644
                bundle.extract(member.replace(mode=mode), destination, filter="data")

    for path in ("index.html", "studio/index.html"):
        page = destination / path
        if not page.is_file() or page.stat().st_size == 0:
            raise ValueError(f"Archive is missing a nonempty {path}")
    return destination, digest.hexdigest()[:12]


def publish(commit, source):
    releases = ROOT / "releases"
    with (ROOT / ".lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        with tempfile.TemporaryDirectory(prefix=".upload-", dir=ROOT) as temp:
            staging = Path(temp)
            site, digest = unpack(source, staging)
            release = releases / f"{commit}-{digest}"
            if not release.exists():
                site.rename(release)
            link = staging / "current"
            link.symlink_to(release.relative_to(ROOT))
            link.replace(ROOT / "current")

        previous = sorted(
            (path for path in releases.iterdir() if path != release and RELEASE.fullmatch(path.name)),
            key=lambda path: path.stat().st_mtime_ns,
            reverse=True,
        )
        for path in previous[2:]:
            shutil.rmtree(path)
    return release.name


def main():
    os.umask(0o022)
    command = os.environ.get("SSH_ORIGINAL_COMMAND", "")
    match = re.fullmatch(r"deploy ([0-9a-f]{40})", command)
    if not match:
        sys.exit("Only a deploy command with a commit SHA is allowed")

    try:
        release = publish(match[1], sys.stdin.buffer)
    except (OSError, EOFError, tarfile.TarError, ValueError) as error:
        sys.exit(f"Deploy failed: {error}")
    print(f"Published {release}")


if __name__ == "__main__":
    main()
