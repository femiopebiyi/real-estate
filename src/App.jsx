import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedListings from './components/FeaturedListings'
import AboutMe from './components/AboutMe'
import Neighborhoods from './components/Neighborhoods'
import Testimonials from './components/Testimonials'
import MarketStats from './components/MarketStats'
import RecentlySold from './components/RecentlySold'
import HomeValuation from './components/HomeValuation'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <FeaturedListings />
        <AboutMe />
        <Neighborhoods />
        <Testimonials />
        <MarketStats />
        <RecentlySold />
        <HomeValuation />
      </main>
      <Footer />
    </div>
  )
}

export default App
