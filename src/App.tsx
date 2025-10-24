import { Navigate, Route, Routes } from 'react-router-dom'
import CalculatorPage from './pages/CalculatorPage'
import HomePage from './pages/HomePage'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/calculadora" element={<CalculatorPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
