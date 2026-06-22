import type { Metadata } from 'next'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export const metadata: Metadata = { title: 'Article — Spinal Surgery Mexico' }

export default function BlogPostPage() {
  return (
    <section className="bg-section-bg min-h-[60vh] py-24 px-9">
      <div className="max-w-[680px] mx-auto">
        <SectionEyebrow className="mb-4">Blog</SectionEyebrow>
        <h1 className="font-heading font-extrabold text-[42px] text-ink mb-4">Article coming soon</h1>
        <p className="text-[18px] text-body">
          This article is not yet available. Check back soon.
        </p>
      </div>
    </section>
  )
}
