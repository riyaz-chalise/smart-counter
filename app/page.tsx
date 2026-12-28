import { BentoFeatures } from '@/components/bento-features'
import { FounderVision } from '@/components/founder-vision'
import { HardwareShowcase } from '@/components/hardware-showcase'
import { InvestorRelations } from '@/components/investor-relations'
import { ProblemSection } from '@/components/problem-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteShell } from '@/components/site-shell'
import { VoiceOS } from '@/components/voice-os'

export default function Page() {
  return (
    <>
      <SiteShell>
        <ProblemSection />
        <VoiceOS />
        <HardwareShowcase />
        <BentoFeatures />
        <FounderVision />
        <InvestorRelations />
      </SiteShell>
      <SiteFooter />
    </>
  )
}
