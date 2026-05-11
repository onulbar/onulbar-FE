import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import BarList from './pages/BarList'
import BarDetail from './pages/BarDetail'
import AuthCallback from './pages/AuthCallback'
import Wishlist from './pages/Wishlist'
import MyReviews from './pages/MyReviews'
import Profile from './pages/Profile'
import { AuthProvider } from './store/auth'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/bars" element={<BarList />} />
            <Route path="/bars/:id" element={<BarDetail />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/my-reviews" element={<MyReviews />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
