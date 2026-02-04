import { Component, type ReactNode } from 'react'
import toast from 'react-hot-toast'

type Props = { children: ReactNode }
type State = { hasError: boolean; error: Error | null }

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to console in development
    console.error('ErrorBoundary caught an error:', error, errorInfo)
    
    // Show toast notification
    toast.error(error.message || 'Bir hata oluştu.')
    
    
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6">
          <div className="text-center">
            <h1 className="text-xl font-semibold text-gray-900">Bir hata oluştu</h1>
            {import.meta.env.DEV && this.state.error && (
              <p className="mt-2 text-sm text-red-600 font-mono">
                {this.state.error.message}
              </p>
            )}
          </div>
          <p className="max-w-md text-center text-gray-600">
            Sayfayı yenileyerek tekrar deneyin. Sorun devam ederse destek ile iletişime geçin.
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-fintech-green px-4 py-2 font-medium text-gray-900 hover:opacity-90"
            >
              Sayfayı yenile
            </button>
            <button
              type="button"
              onClick={this.handleReset}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 font-medium text-gray-700 hover:bg-gray-50"
            >
              Tekrar dene
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}