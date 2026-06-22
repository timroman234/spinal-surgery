import type { Metadata } from 'next'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export const metadata: Metadata = { title: 'Your Patient Consultant — Spinal Surgery Mexico' }

export default function ConsultantPage() {
  return (
    <section className="bg-section-bg min-h-[60vh] py-24 px-9">
      <div className="max-w-[1128px] mx-auto">
        <SectionEyebrow className="mb-4">Meet your consultant</SectionEyebrow>
        <h1 className="font-heading font-extrabold text-[48px] text-ink mb-4">Your Patient Consultant</h1>
        <p className="text-[18px] text-body max-w-prose">
          Gregory Pope is your dedicated patient consultant. Full page coming soon.
        </p>
      </div>
    </section>
  )
}
