import { useState } from 'react'
import BriefPanel from './BriefPanel'
import EmailCanvas from './EmailCanvas'
import Inspector from './Inspector'
import { variants, type LayerId, type Variant } from '../../data/whoop'

type Theme = 'dark' | 'light'
type Device = 'desktop' | 'mobile'

interface GenerateScreenProps {
  onViewBrand: () => void
  onPreview: () => void
}

export default function GenerateScreen({ onViewBrand, onPreview }: GenerateScreenProps) {
  const [theme, setTheme] = useState<Theme>('dark')
  const [device, setDevice] = useState<Device>('desktop')
  const [variant, setVariant] = useState<Variant>(variants[0])
  const [selectedLayer, setSelectedLayer] = useState<LayerId | null>(null)
  const [ctaFixed, setCtaFixed] = useState(false)
  const [legalInserted, setLegalInserted] = useState(false)

  return (
    <div className="animate-fade-up flex h-full min-h-0 w-full">
      <BriefPanel onViewBrand={onViewBrand} />

      <div className="min-w-0 flex-1">
        <EmailCanvas
          theme={theme}
          device={device}
          variant={variant}
          ctaFixed={ctaFixed}
          legalInserted={legalInserted}
          selectedLayer={selectedLayer}
          onSelectLayer={setSelectedLayer}
          onSetTheme={setTheme}
          onSetDevice={setDevice}
          onPreview={onPreview}
        />
      </div>

      <Inspector
        selectedLayer={selectedLayer}
        variant={variant}
        onSelectVariant={setVariant}
        theme={theme}
        onSetTheme={setTheme}
        ctaFixed={ctaFixed}
        legalInserted={legalInserted}
        onApplyContrastFix={() => setCtaFixed(true)}
        onInsertDisclosure={() => setLegalInserted(true)}
        onViewBrand={onViewBrand}
      />
    </div>
  )
}
