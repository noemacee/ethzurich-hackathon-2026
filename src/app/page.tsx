import Hero from "@/components/Hero"
import ButtonsSection from "@/components/ButtonsSection"
import Jury from "@/components/Jury"
import FAQ from "@/components/FAQ"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Hero />
      <ButtonsSection />
      <Jury />
      <FAQ />
      <Footer />
    </main>
  )
}
