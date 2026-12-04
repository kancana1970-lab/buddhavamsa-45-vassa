import React, { useState, useEffect } from 'react';

export const ErrorBoundary = ({ children }) => {
  const [hasError, setHasError] = useState(false);

  const handleError = (error) => {
    console.error('Error caught:', error);
    setHasError(true);
  };

  if (hasError) {
    return (
      <div className="min-h-screen bg-parchment maroon text-gold p-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold maroon mb-4">Something went wrong</h2>
          <p className="text-marron mb-6">We're sorry, but an error occurred. Please try again.</p>
          <button
            onClick={() => window.location.reload()}
            className="py-2 px-4 bg-gold text-maroon font-medium rounded hover:bg-gold/90 transition-colors"
          >
            Reload
          </button>
        </div>
      </div>
    );
  }

  return <React.Children.only children />;
};
