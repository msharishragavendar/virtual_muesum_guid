import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onError?: (error: Error) => void;
  fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected 3D rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Virtual Museum ErrorBoundary caught error:', error, info);
    this.props.onError?.(error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="museum-overlay loading-overlay" role="alert">
          <div className="loading-card">
            <p className="eyebrow-label">RENDERING DIAGNOSTIC</p>
            <h2 className="loading-title">
              {this.props.fallbackTitle ?? 'VIRTUAL MUSEUM'}
            </h2>
            <div className="error-box">
              <p className="error-heading">Unable to Initialize 3D Scene</p>
              <p className="error-detail">{this.state.message}</p>
              <button
                type="button"
                className="museum-btn"
                onClick={() => window.location.reload()}
              >
                RELOAD APPLICATION
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
