import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Albums from './pages/Albums'
import Artists from './pages/Artists'
import Events from './pages/Events'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import SingleAlbum from './pages/SingleAlbum'
import SingleArtist from './pages/SingleArtist'
import './assets/css/bootstrap.min.css'
import './assets/css/style.css'
import './assets/css/auth.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/albums" 
              element={
                <ProtectedRoute>
                  <Albums />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/albums/:id" 
              element={
                <ProtectedRoute>
                  <SingleAlbum />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/artists" 
              element={
                <ProtectedRoute>
                  <Artists />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/artists/:id" 
              element={
                <ProtectedRoute>
                  <SingleArtist />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/events" 
              element={
                <ProtectedRoute>
                  <Events />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/gallery" 
              element={
                <ProtectedRoute>
                  <Gallery />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/contact" 
              element={
                <ProtectedRoute>
                  <Contact />
                </ProtectedRoute>
              } 
            />
            

            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;