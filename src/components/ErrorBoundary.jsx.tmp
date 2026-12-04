import { useState, useEffect } from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
    this.handleError = this.handleError.bind(this);
  }

  handleError(error, errorInfo) {
    this.setState({ hasError: true, error, errorInfo });
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to console so we can see it in Vercel logs
    console.error('React ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      // Display the error visibly instead of blank white screen
      return (
        <div className="min-h-screen bg-parchment maroon text-gold p-6">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold maroon mb-4">
              Something went wrong
            </h2>
            <p className="text-marron mb-6">
              We're sorry, but an error occurred. Please try again.
            </p>
            <details className="bg-gold/10 maroon/5 rounded p-4 mx-auto w-80 mb-6">
              <summary className="text-gold font-medium">
                Error details
              </summary>
              <pre className="text-xs maroon overflow-auto max-h-96">
                {this.state.error.message}
              </pre>
            </details>
            <button
              onClick={() => this.setState({ hasError: false, error: null, errorInfo: null })}
              className="py-2 px-4 bg-gold text-maroon font-medium rounded hover:bg-gold/90 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
