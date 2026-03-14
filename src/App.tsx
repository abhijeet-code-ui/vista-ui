import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import DotGlobeHeroDemo from './components/ui/demo'
import { Navbar } from './components/ui/navbar'
import CustomAuthDemo from './components/ui/auth-demo'
import { SpiralLoading } from './components/ui/spiral-loading'

import { MarqueeDemo } from './components/ui/marquee-demo'
import { Features9 } from './components/ui/features-9'
import { FeatureSection } from './components/ui/stack-feature-section'
import { HeroSection02 } from './components/ui/hero-02'
import { Connect } from './components/ui/connect'
import { NewsletterForm } from './components/ui/newsletter-form'
import { Footer } from './components/ui/large-name-footer'
import { ScrollMorphHero } from './components/ui/scroll-morph-hero'

function App() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  return (
    <main className="min-h-screen bg-background relative">
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed inset-0 z-[200]"
          >
            <SpiralLoading onLoadingComplete={() => setIsLoading(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <Navbar onLoginClick={() => setIsAuthOpen(true)} />
        <DotGlobeHeroDemo />
        <div className="pb-10">
          <MarqueeDemo />
        </div>
        <ScrollMorphHero />
        <Features9 />
        <FeatureSection />
        <HeroSection02 />
        <Connect />
        <div className="py-20 px-6">
          <NewsletterForm />
        </div>
        <Footer />
      </div>

      <AnimatePresence>
        {isAuthOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
          >
            <CustomAuthDemo onClose={() => setIsAuthOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}

export default App
