import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// This line is the most important line for styling.
// It MUST be in this file (`main.jsx`) to work.
import './index.css' 

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)