'use client'

import { SpiralAnimation } from "@/components/ui/spiral-animation"
import { useEffect } from 'react'

const SpiralLoading = ({ onLoadingComplete }: { onLoadingComplete: () => void }) => {
  // Automatically complete loading after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onLoadingComplete();
    }, 8000)
    
    return () => clearTimeout(timer)
  }, [onLoadingComplete])
  
  return (
    <div className="fixed inset-0 w-full h-full overflow-hidden bg-black z-[200]">
      {/* Spiral Animation */}
      <div className="absolute inset-0">
        <SpiralAnimation />
      </div>
    </div>
  )
}

export { SpiralLoading }
