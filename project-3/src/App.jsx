import './App.css'
import { BrowserRouter, Routes, Route} from 'react-router'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './pages/Home/Home.jsx'
import Submitrequest from './pages/SubmitRequest/Submitrequest.jsx'

function App() {
  return (
    <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home /> } />
          <Route path='/helpcenter' element={<Home/>} />
          <Route path='/submitrequest' element={<Submitrequest />} />
          <Route path='/usingabstract' element={<Submitrequest/>} />
        </Routes>
        <Footer />
    </BrowserRouter>
  )
}

export default App
