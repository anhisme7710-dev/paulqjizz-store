import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Products from './components/Products.jsx'
import Payment from './components/Payment.jsx'
import About from './components/About.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import CheckoutModal from './components/modals/CheckoutModal.jsx'
import LoginModal from './components/modals/LoginModal.jsx'
import AdminPanel from './components/modals/AdminPanel.jsx'

export default function App() {
  return (
    <div className="min-h-screen font-outfit">
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Payment />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <CheckoutModal />
      <LoginModal />
      <AdminPanel />
    </div>
  )
}
