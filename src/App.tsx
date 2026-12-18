
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { EstiloGlobal } from './styles'
import Home from './pages/Home'
import Perfil from './pages/Perfil'

function App() {
  return (
    <BrowserRouter>
      <EstiloGlobal />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurante/:id" element={<Perfil />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
