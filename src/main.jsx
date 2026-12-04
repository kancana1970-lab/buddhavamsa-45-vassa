import React from 'react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { ErrorBoundary } from './components/ErrorBoundary';

// ErrorBoundary to catch runtime errors and display them instead of blank white screen
const errorBoundary = new ErrorBoundary();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <errorBoundary>
      <App />
    </errorBoundary>
  </StrictMode>
);
