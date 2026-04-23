import ModernTemplate from './templates/ModernTemplate'
import ClassicTemplate from './templates/ClassicTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import CreativeTemplate from './templates/CreativeTemplate'
import ExecutiveTemplate from './templates/ExecutiveTemplate'

const TEMPLATE_MAP = {
  modern: ModernTemplate,
  classic: ClassicTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
}

export default function ResumePreview({ resume }) {
  const Template = TEMPLATE_MAP[resume?.template] || ModernTemplate

  const fontSizeMap = { small: '11px', medium: '12px', large: '13px' }
  const baseSize = fontSizeMap[resume?.theme?.fontSize] || '12px'

  return (
    <div
      id="resume-preview-content"
      className="w-full shadow-2xl rounded-lg overflow-hidden"
      style={{
        fontFamily: resume?.theme?.fontFamily || 'Plus Jakarta Sans',
        fontSize: baseSize,
        background: '#ffffff',
        minHeight: '1123px', // A4 height in px at 96dpi
      }}
    >
      <Template resume={resume} primaryColor={resume?.theme?.primaryColor || '#2563eb'} />
    </div>
  )
}
