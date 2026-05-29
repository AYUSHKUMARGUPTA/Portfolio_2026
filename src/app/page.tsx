import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import BentoGrid from '@/components/BentoGrid'
import Projects from '@/components/Projects'
import Academic from '@/components/Academic'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-[#0B0F19] min-h-screen overflow-x-hidden">
      <Nav />
      <Hero />
      <BentoGrid />
      <Projects />
      <Academic />
      <Footer />
    </main>
  )
}