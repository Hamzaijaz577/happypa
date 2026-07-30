import { Routes, Route } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import Home from './pages/Home'
import FlowerDesigns from './pages/FlowerDesigns'
import WeddingsEvents from './pages/WeddingsEvents'
import Workshops from './pages/Workshops'
import About from './pages/About'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/flower-designs" element={<FlowerDesigns />} />
        <Route path="/events" element={<WeddingsEvents />} />
        <Route path="/workshops" element={<Workshops />} />
        <Route path="/about" element={<About />} />
      </Route>
    </Routes>
  )
}
