export default {
  eleventyComputed: {
    layout: (data) => data.page.inputPath.endsWith(".md") ? (data.published === true ? "article.njk" : false) : data.layout,
    permalink: (data) => data.page.inputPath.endsWith(".md")
      ? (data.published === true ? `/blog/${data.slug}/index.html` : false)
      : data.permalink,
  },
}
