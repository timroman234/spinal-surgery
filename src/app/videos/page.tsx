import type { Metadata } from 'next'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import VideoGrid from '@/components/video/VideoGrid'
import { videos } from '@/data/videos'

export const metadata: Metadata = { title: 'Patient Video Testimonials — Spinal Surgery Mexico' }

export default function VideosPage() {
  return (
    <section className="bg-section-bg min-h-[60vh] py-16 px-9">
      <div className="max-w-[1128px] mx-auto">
        <SectionEyebrow className="mb-3">What our patients say</SectionEyebrow>
        <h1 className="font-heading font-extrabold text-[42px] text-ink mb-8">Patient Video Testimonials</h1>
        <VideoGrid videos={videos} />
      </div>
    </section>
  )
}
