import Login from './components/Login'
import Signup from './components/signup'
import Home from './components/Home'
import MovieDetail from './components/MovieDetail'
import { BrowserRouter, Routes, Route } from 'react-router'
import ProtectedRoute from './components/ProtectedRoute'
import NotFound from './components/NotFound'
import About from './components/About'
import Favourites from './components/Favourites'
import { Toaster } from 'react-hot-toast'
import './App.css'

function App() {
  return (
    <>
      <Toaster position="bottom-right" toastOptions={{ style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' } }} />
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/movies/:id" element={<ProtectedRoute><MovieDetail /></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute><About /></ProtectedRoute>} />
        <Route path="/favourites" element={<ProtectedRoute><Favourites /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
