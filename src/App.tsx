import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider } from './lib/themes/themeProvider'
import { Dashboard } from './pages/Dashboard'
import { Tables } from './pages/Tables'
import { Menu } from './pages/Menu'
import { Orders } from './pages/Orders'
import { Payment } from './pages/Payment'
import { Settings } from './pages/Settings'
import './index.css'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/tables" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tables" element={<Tables />} />
          <Route path="/menu/:tableId" element={<Menu />} />
          <Route path="/orders/:orderId" element={<Orders />} />
          <Route path="/payment/:orderId" element={<Payment />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
