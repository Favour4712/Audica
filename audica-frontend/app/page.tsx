import Header from "@/components/header"
import Hero from "@/components/hero"
import Features from "@/components/features"
import Integration from "@/components/integration"
import HowItWorks from "@/components/how-it-works"
import UseCases from "@/components/use-cases"
import Security from "@/components/security"
import Stats from "@/components/stats"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background overflow-hidden">
        <Hero />
        <Features />
        <Integration />
        <HowItWorks />
        <UseCases />
        <Security />
        <Stats />
        <Footer />
      </main>
    </>
  )
}
