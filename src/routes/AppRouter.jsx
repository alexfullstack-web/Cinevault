import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useApp } from '../context/AppContext.jsx'
import Header from '../components/Header.jsx'
import Footer from '../components/Footer.jsx'

import HomePage from '../pages/HomePage.jsx'
import MoviesPage from '../pages/MoviesPage.jsx'
import MovieDetailPage from '../pages/MovieDetailPage.jsx'
import FavoritesPage from '../pages/FavoritesPage.jsx'
import DashboardPage from '../pages/DashboardPage.jsx'
import LoginPage from '../pages/LoginPage.jsx'

function ProtectedRoute({ children }) {
  const { usuario } = useApp()
  if (!usuario) {
    return <Navigate to="/login" replace />
  }
  return children
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Header />
      <main className="cv-main">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/filmes" element={<MoviesPage />} />
          <Route path="/filmes/:id" element={<MovieDetailPage />} />
          <Route
            path="/favoritos"
            element={
              <ProtectedRoute>
                <FavoritesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default AppRouter
