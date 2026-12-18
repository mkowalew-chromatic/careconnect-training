import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { configureClient } from '@careconnect/api-client';
import { ToastProvider } from '@careconnect/design-system';
import '@careconnect/design-system/styles';
import App from './App';

configureClient('portal');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
