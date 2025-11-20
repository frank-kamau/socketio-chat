import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ClerkProvider } from '@clerk/clerk-react';

const pk = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
// If using Clerk, initialize it here (not shown in original code)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClerkProvider publishableKey={pk}>
    <App />
    </ClerkProvider>
  </StrictMode>,
)
