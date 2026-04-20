import { Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from './components/layout/MainLayout'
import { Dashboard } from './pages/Dashboard'
import { HolderDetail } from './pages/HolderDetail'
import { LiquidityDetail } from './pages/LiquidityDetail'
import { Reports } from './pages/Reports'
import { TokenScanner } from './pages/TokenScanner'
import { Watchlist } from './pages/Watchlist'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="scanner" element={<TokenScanner />} />
        <Route path="liquidity" element={<LiquidityDetail />} />
        <Route path="holders" element={<HolderDetail />} />
        <Route path="watchlist" element={<Watchlist />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Navigate to="/" replace />} />
        <Route path="logout" element={<Navigate to="/" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
