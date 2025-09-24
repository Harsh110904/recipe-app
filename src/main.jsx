import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import App from './App.jsx'
import RecipeContext from './context/RecipeContext.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
<RecipeContext>
    <BrowserRouter>
      <App />
      <ToastContainer />
    </BrowserRouter>
</RecipeContext>
 
)

// Removed the main function and export as it's no longer needed