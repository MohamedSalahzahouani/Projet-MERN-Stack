// client/src/main.jsx

import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import App from './App.jsx'
import Home from './Home.jsx'
import Update from './Update.jsx'
import Login from './Login.jsx'
import Register from './Register.jsx'
import AdminDashboard from './AdminDashboard.jsx'
import { AuthProvider } from './AuthContext.jsx'
import "./index.css"
import "./App.css"

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <React.StrictMode>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/register" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<App />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/update/:id" element={<Update />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </AuthProvider>
    </React.StrictMode>
  </BrowserRouter>
)
