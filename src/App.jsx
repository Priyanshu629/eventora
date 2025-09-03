
import Home from './components/Home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Events from './components/Events'
import EventDetails from './components/EventDetails'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route index element={<Home />} />
        <Route path='/explore-events' element={<Events />} />
        <Route path='/details/:id' element={<EventDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
