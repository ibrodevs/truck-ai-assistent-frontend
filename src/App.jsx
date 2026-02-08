import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import Dashboard from './components/Dashboard'
import Chat from './components/Chat'
import DriverMatching from './components/DriverMatching'
import DriverProfile from './components/DriverProfile'
import History from './components/History'
import Settings from './components/Settings'
import Analytics from './components/Analytics'
import Notifications from './components/Notifications'
import Help from './components/Help'
import NotFound from './components/NotFound'
import ErrorBoundary from './components/ErrorBoundary'
import Loading from './components/Loading'
import Navbar from './components/Navbar'
import { checkAuth } from './services/api'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      try {
        const response = await checkAuth()
        if (response.data.authenticated) {
          setUser(response.data.user)
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setLoading(false)
      }
    }

    initAuth()
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen">
          {user && <Navbar user={user} setUser={setUser} />}
        
        <Routes>
          <Route 
            path="/login" 
            element={
              user ? <Navigate to="/dashboard" /> : <Login setUser={setUser} />
            } 
          />
          <Route 
            path="/register" 
            element={
              user ? <Navigate to="/dashboard" /> : <Register setUser={setUser} />
            } 
          />
          <Route 
            path="/dashboard" 
            element={
              user ? <Dashboard user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/chat/:assistantType" 
            element={
              user ? <Chat user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/chat/:assistantType/:conversationId" 
            element={
              user ? <Chat user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/driver-matching" 
            element={
              user ? <DriverMatching user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/driver/:driverId" 
            element={
              user ? <DriverProfile user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/history" 
            element={
              user ? <History user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/settings" 
            element={
              user ? <Settings user={user} setUser={setUser} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/analytics" 
            element={
              user ? <Analytics user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/notifications" 
            element={
              user ? <Notifications user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/help" 
            element={
              user ? <Help user={user} /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="/" 
            element={
              user ? <Navigate to="/dashboard" /> : <Navigate to="/login" />
            } 
          />
          <Route 
            path="*" 
            element={<NotFound />} 
          />
        </Routes>
      </div>
      </Router>
    </ErrorBoundary>

  )
}

export default App
