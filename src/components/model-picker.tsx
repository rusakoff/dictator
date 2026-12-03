import { ListBox, Select } from "@heroui/react"
import { Cpu } from "lucide-react"
import { isModelId, modelLanguageLabel, models, type ModelId } from "@/lib/models"

type Props = {
  model?: ModelId
  exclude?: ModelId
  onModel: (model: ModelId) => void
  disabled: boolean
}

export function ModelPicker({ model, exclude, onModel, disabled }: Props) {
  const comparing = model === undefined
  return (
    <Select className={comparing ? "composer-select compare-select" : "composer-select model-select"}
      aria-label={comparing ? "Try another model" : "Transcription model"}
      value={model ?? null} placeholder="Try another model" isDisabled={disabled}
      onChange={(value) => { if (isModelId(value)) onModel(value) }}>
      <Select.Trigger><Cpu aria-hidden="true" /><Select.Value /><Select.Indicator /></Select.Trigger>
      <Select.Popover className="composer-menu">
        <ListBox>
          {Object.entries(models).filter(([id]) => id !== exclude).map(([id, option]) => (
            <ListBox.Item id={id} key={id} textValue={option.label}>
              <span>
                {option.label}
                <small className="model-language-note">{modelLanguageLabel(option) ?? "Multilingual"}</small>
              </span>
              <span className="model-size">{option.weight} MB</span><ListBox.ItemIndicator />
            </ListBox.Item>
          ))}
        </ListBox>
      </Select.Popover>
    </Select>
  )
}
