import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './AppLayout'
import HomePage from '@/pages/home'
import RequestExamplePage from '@/pages/examples/request'
import StoreExamplePage from '@/pages/examples/store'
import NotFoundPage from '@/pages/not-found'

const AppRoutes = () => (
  <Routes>
    <Route element={<AppLayout />}>
      <Route index element={<HomePage />} />
      <Route path="examples">
        <Route index element={<Navigate to="/examples/request" replace />} />
        <Route path="request" element={<RequestExamplePage />} />
        <Route path="store" element={<StoreExamplePage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
)

export default AppRoutes
