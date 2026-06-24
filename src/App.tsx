import Navigation from './sections/Navigation'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Capabilities from './sections/Capabilities'
import GrowthTiers from './sections/GrowthTiers'
import Footer from './sections/Footer'

function App() {
  return (
    <div className="relative min-h-screen bg-void text-white overflow-x-hidden">
      <Navigation />
      <Hero />
      <Services />
      <Capabilities />
      <GrowthTiers />
      <Footer />
    </div>
  )
}

export default App
