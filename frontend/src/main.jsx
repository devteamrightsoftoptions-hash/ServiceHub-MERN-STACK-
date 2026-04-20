import React from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./index.css"

import { SocketProvider } from './context/SocketContext.jsx'
import App from './App.jsx'

createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <SocketProvider>
      <App />
    </SocketProvider>
  </React.StrictMode>,
)

// import { StrictMode } from 'react';
// import { createRoot } from 'react-dom/client';

// import App from './App.jsx';

// const root = createRoot(document.getElementById('root'));
// root.render(
//   <StrictMode>
//     <App />
//   </StrictMode>
// );
