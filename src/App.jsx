import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import PopularDishes from './components/PopularDishes'
import Partners from './components/Partners'
import KeyFeatures from './components/KeyFeatures'
import Testimonial from './components/Testimonial'
import Contact from './components/Contact'
import Footer from './components/Footer'

import About from "./components/Pages/About"
import Menu from "./components/Pages/Menu"
import ContactUs from "./components/Pages/ContactUs"
import BookNow from "./components/Pages/BookNow"

// Home page sections
const HomePage = () => (
  <>
    <Hero />
    <PopularDishes />
    <Partners />
    <KeyFeatures />
    <Testimonial />
    <Contact />
  </>
)

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/aboutus" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/booknow" element={<BookNow />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
