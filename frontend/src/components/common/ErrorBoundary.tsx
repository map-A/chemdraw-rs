import { t } from '../../i18n';
import React, { Component, type ReactNode } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[React ErrorBoundary caught error]:', error, errorInfo);
    this.setState({ errorInfo });
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onReset) {
      this.props.onReset();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center p-6 text-center h-full w-full bg-slate-50 border border-rose-200 rounded-lg select-text text-slate-800">
          <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 mb-3 shadow-inner">
            <AlertCircle className="w-5 h-5" />
          </div>
          <h3 className="font-semibold text-sm text-slate-800 mb-1">
            {this.props.fallbackTitle || t('error.component_error', 'Component encountered an error')}
          </h3>
          <p className="text-xs text-rose-600 font-mono bg-rose-50/80 px-2 py-1.5 rounded max-w-md break-words mb-3 border border-rose-100">
            {this.state.error?.message || t('error.unknown_runtime', 'Unknown runtime error')}
          </p>
          <div className="flex gap-2">
            <button
              onClick={this.handleReset}
              className="px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded text-xs font-medium text-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-500" />
              {t('error.try_recover', 'Try Recover')}
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 rounded text-xs font-medium text-white transition-colors cursor-pointer shadow-xs"
            >
              {t('error.reload', 'Reload')}
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
