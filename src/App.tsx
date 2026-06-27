import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import GenerateScreen from './components/generate/GenerateScreen'
import BrandScreen from './components/brand/BrandScreen'
import PreviewScreen from './components/preview/PreviewScreen'
import OrchestrationScreen from './components/orchestration/OrchestrationScreen'
import MeasurementScreen from './components/measurement/MeasurementScreen'
import type { View } from './data/whoop'

export default function App() {
  const [view, setView] = useState<View>('generate')

  return (
    <div className="flex h-full w-full overflow-hidden" style={{ backgroundColor: 'var(--ht-canvas)' }}>
      <Sidebar view={view} onNavigate={setView} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar view={view} onNavigate={setView} />

        <main className="app-canvas min-h-0 flex-1 overflow-hidden">
          {view === 'generate' && (
            <GenerateScreen key="generate" onViewBrand={() => setView('brand')} onPreview={() => setView('preview')} />
          )}
          {view === 'brand' && <BrandScreen key="brand" />}
          {view === 'preview' && <PreviewScreen key="preview" onBack={() => setView('generate')} />}
          {view === 'orchestration' && (
            <OrchestrationScreen key="orchestration" onViewBrand={() => setView('brand')} />
          )}
          {view === 'measurement' && (
            <MeasurementScreen key="measurement" onViewGenerate={() => setView('generate')} />
          )}
        </main>
      </div>
    </div>
  )
}
