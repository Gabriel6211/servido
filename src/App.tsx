import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home/Home'
import Base from './pages/Base/Base'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/base" element={<Base />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
