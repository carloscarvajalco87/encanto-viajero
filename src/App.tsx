import Header from './components/Header'
import Hero from './components/Hero'
import Experiences from './components/Experiences'
import WhyUs from './components/WhyUs'
import Testimonials from './components/Testimonials'
import Explorer from './components/Explorer'
import LeadCapture from './components/LeadCapture'
import CtaStrip from './components/CtaStrip'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Experiences />
        <WhyUs />
        <Testimonials />
        <Explorer />
        <LeadCapture />
        <CtaStrip />
      </main>
      <Footer />
    </>
  )
}

export default App