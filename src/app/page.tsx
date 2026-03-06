import { Navbar } from '@/components/Navbar'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Publications } from '@/components/Publications'
import { Experience } from '@/components/Experience'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-surface transition-colors duration-300">
      <Navbar />
      <Hero />
      <About />
      <Publications />
      <Experience />
      <Contact />
      <Footer />
    </main>
  )
}
