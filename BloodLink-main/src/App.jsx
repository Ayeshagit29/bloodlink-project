import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import MapPage from "./pages/MapPage"
import EmergencyPage from './pages/EmergencyPage'
import RegisterPage from './pages/RegisterPage'
import LoginPage from './pages/LoginPage'
import BloodDemandPage from './pages/BloodDemandPage'
import FindDonors from "./pages/FindDonors"
import Dashboard from "./pages/Dashboard"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/find-donors" element={<FindDonors />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/map" element={<MapPage />} />
        <Route path="/emergency" element={<EmergencyPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blood-demand" element={<BloodDemandPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
