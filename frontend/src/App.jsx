import React from 'react';
import Router from './routes/Router';
import { Toaster } from 'react-hot-toast'; // <-- 1. IMPORT THE TOASTER

function App() {
  // 2. We wrap the <Router /> in a React Fragment (<>...</>)
  //    so we can add the <Toaster /> component alongside it.
  return (
    <>
      {/* This component will render all the toast notifications for our app */}
      <Toaster
        position="top-center" // You can change this to 'top-right', 'bottom-center', etc.
        toastOptions={{
          // Define default options for different types of toasts
          success: {
            duration: 3000, // How long the success message will stay
          },
          error: {
            duration: 5000, // How long the error message will stay
          },
          // Default styling for all toasts
          style: {
            fontSize: '16px',
            maxWidth: '500px',
            padding: '16px 24px',
            backgroundColor: '#363636', // A nice dark background
            color: '#fff', // White text for good contrast
          },
        }}
      />
      <Router />
    </>
  );
}

export default App;