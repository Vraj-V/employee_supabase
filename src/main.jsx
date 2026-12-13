import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ErrorBoundary } from 'react-error-boundary'
import ErrorFallback from './components/ErrorBoundary.jsx'
import toast, { Toaster } from 'react-hot-toast';

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <ErrorBoundary FallbackComponent={ErrorFallback} 
                onError={(error, info) => {console.error('Caught:', error, info.componentStack); toast.error(error.message) }}
                onReset={() => {console.log('Resetting...'); window.location.reload()}}>
      <App />
      <Toaster />
    </ErrorBoundary>
  </StrictMode>,
)
