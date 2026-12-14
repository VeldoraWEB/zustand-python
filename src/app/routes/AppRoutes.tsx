import { Routes, Route } from 'react-router-dom'
import RootLayout from '@/app/layouts/RootLayout'
import PrivateRoute from './PrivateRoute'
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import MyListPage from '@/pages/MyListPage'
import AnimePage from '@/pages/AnimePage'
import NotFoundPage from '@/pages/NotFoundPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/anime/:slug" element={<AnimePage />} />
        <Route
          path="/my-list"
          element={
            <PrivateRoute>
              <MyListPage />
            </PrivateRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}