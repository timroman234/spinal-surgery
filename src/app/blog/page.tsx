import type { Metadata } from 'next'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export const metadata: Metadata = { title: 'Blog & Articles — Spinal Surgery Mexico' }

export default function BlogPage() {
  return (
    <section className="bg-section-bg min-h-[60vh] py-24 px-9">
      <div className="max-w-[1128px] mx-auto">
        <SectionEyebrow className="mb-4">Patient resources</SectionEyebrow>
        <h1 className="font-heading font-extrabold text-[48px] text-ink mb-4">Blog &amp; Articles</h1>
        <p className="text-[18px] text-body max-w-prose">
          Articles and guides for patients considering spinal surgery in Mexico. Coming soon.
        </p>
      </div>
    </section>
  )
}
