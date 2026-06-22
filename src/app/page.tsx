import type { Metadata } from 'next'
import HeroSection from '@/components/sections/HeroSection'
import StatsStrip from '@/components/sections/StatsStrip'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import DrSalmonSection from '@/components/sections/DrSalmonSection'
import CostDifferenceSection from '@/components/sections/CostDifferenceSection'
import SpaSection from '@/components/sections/SpaSection'
import ProceduresSection from '@/components/sections/ProceduresSection'
import ConciergeSection from '@/components/sections/ConciergeSection'
import ConsultationCTA from '@/components/sections/ConsultationCTA'

export const metadata: Metadata = {
  title: 'Spinal Surgery Mexico — Expert Neurosurgery at 1/3 the Cost',
  description:
    'Board-certified neurosurgical care with Dr. Mario Salmon in San Miguel de Allende. U.S. and Canadian patients pay roughly one-third of home prices.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsStrip />
      <TestimonialsSection />
      <DrSalmonSection />
      <CostDifferenceSection />
      <SpaSection />
      <ProceduresSection />
      <ConciergeSection />
      <ConsultationCTA />
    </>
  )
}
