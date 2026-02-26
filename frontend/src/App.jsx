import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Pricing from './components/Pricing'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'



import './index.css'

export default function App(){
  return <div className="min-h-screen bg-slate-950 text-white  ">
    <Navbar/>
    <Hero/>
    <Features/>
    <Pricing/>
    <Testimonials/>
    <Footer/>
  </div>

}

