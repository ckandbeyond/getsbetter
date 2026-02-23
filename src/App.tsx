import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import AboutBook from './components/sections/AboutBook'
import AboutAuthor from './components/sections/AboutAuthor'
import Superpowers from './components/sections/Superpowers'
import Gallery from './components/sections/Gallery'
import Purchase from './components/sections/Purchase'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutBook />
        <AboutAuthor />
        <Superpowers />
        <Gallery />
        <Purchase />
      </main>
      <Footer />
    </>
  )
}
