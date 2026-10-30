import { t } from './i18n';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from './components/common/ErrorBoundary'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallbackTitle={t('app.error_title', 'ChemDraw-RS Application Error')}>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
