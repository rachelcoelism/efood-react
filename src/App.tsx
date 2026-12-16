import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { EstiloGlobal } from './styles'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Perfil from './pages/Perfil'

function App() {
  return (
    <BrowserRouter>
      <EstiloGlobal />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurante/:id" element={<Perfil />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App