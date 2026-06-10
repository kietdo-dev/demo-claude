import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { LogoWall } from './components/LogoWall'
import { Stats } from './components/Stats'
import { Audiences } from './components/Audiences'
import { Process } from './components/Process'
import { Sectors } from './components/Sectors'
import { Testimonials } from './components/Testimonials'
import { CtaBand } from './components/CtaBand'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="grain relative">
      <Nav />
      <main>
        <Hero />
        <LogoWall />
        <Stats />
        <Audiences />
        <Process />
        <Sectors />
        <Testimonials />
        <CtaBand />
      </main>
      <Footer />
    </div>
  )
}

export default App
