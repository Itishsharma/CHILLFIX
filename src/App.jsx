// src/App.jsx
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import WhyUs from './components/WhyUs'
import Services from './components/Services'
import About from './components/About'
import BookingForm from './components/BookingForm'
import Footer from './components/Footer'

export default function App() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <Navbar scrollTo={scrollTo} />
      <Hero scrollTo={scrollTo} />
      <WhyUs />
      <Services />
      <About />
      <BookingForm />
      <Footer scrollTo={scrollTo} />
    </div>
  )
}