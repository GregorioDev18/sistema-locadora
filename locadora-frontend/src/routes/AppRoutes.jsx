import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'

function Home() {
  return (
    <div>
      <h2>Bem-vindo à Locadora!</h2>
      <p>Gerencie clientes, mídias, exemplares e locações em um só lugar.</p>
    </div>
  )
}

function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default AppRoutes