import { Home } from './pages/home'
import { Toaster } from 'react-hot-toast'
import Dashboard from './pages/dashboard'
import { Signup } from './pages/signup'
import { Signin } from './pages/signin'
import { SharedLibrary } from './pages/SharedLibrary'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <>
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#18181b', // zinc-900
            color: '#e4e4e7', // zinc-200
            border: '1px solid #27272a', // zinc-800
          },
          success: {
            iconTheme: {
              primary: '#34d399', // emerald-400
              secondary: '#18181b',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444', // red-500
              secondary: '#18181b',
            },
          },
        }}
      />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/share/:shareLink" element={<SharedLibrary />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App