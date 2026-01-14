import { Routes, Route } from 'react-router-dom'
import HomeClassic from './pages/HomeClassic'
import HomeUrban from './pages/HomeUrban'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeClassic />} />
      <Route path="/urban" element={<HomeUrban />} />
    </Routes>
  )
}

export default App
