import type { Metadata } from 'next'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export const metadata: Metadata = { title: 'Dr. Mario Salmon — Spinal Surgery Mexico' }

export default function SurgeonPage() {
  return (
    <section className="bg-section-bg min-h-[60vh] py-24 px-9">
      <div className="max-w-[1128px] mx-auto">
        <SectionEyebrow className="mb-4">Your surgeon</SectionEyebrow>
        <h1 className="font-heading font-extrabold text-[48px] text-ink mb-4">Dr. Mario Salmon — Neurosurgeon</h1>
        <p className="text-[18px] text-body max-w-prose">
          Full biography and credentials page coming soon.
        </p>
      </div>
    </section>
  )
}
