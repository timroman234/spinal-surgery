import VideoGrid from '@/components/video/VideoGrid'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { videos } from '@/data/videos'

export default function TestimonialsSection() {
  return (
    <section className="bg-section-bg py-[60px] px-9">
      <div className="max-w-[1128px] mx-auto">
        {/* Header */}
        <div className="flex items-end justify-between mb-[26px] flex-wrap gap-[14px]">
          <div>
            <SectionEyebrow className="mb-3">What our patients say</SectionEyebrow>
            <h2 className="font-heading font-extrabold text-[36px] leading-[1.05] tracking-[-0.01em] text-ink">
              Patient video testimonials
            </h2>
          </div>
          <div className="text-[13.5px] text-body-muted max-w-[330px] text-right">
            24 testimonials available —{' '}
            <strong className="text-deep-text">none load until you press play</strong>, keeping the page fast.
          </div>
        </div>

        {/* Two rows of 3 videos (6 total — bottom row uses placeholder cards) */}
        <VideoGrid videos={videos} />

        {/* Footer buttons */}
        <div className="flex gap-[13px] justify-center mt-[30px] flex-wrap">
          <a
            href="/videos"
            className="bg-navy text-white font-heading font-bold text-[14px] px-6 py-[13px] rounded-btn no-underline hover:bg-[#0d2e57] transition-colors"
          >
            Watch all 24 testimonials
          </a>
          <a
            href="https://www.youtube.com/@SpinalSurgeryMexico"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#c5d0da] text-navy font-heading font-bold text-[14px] px-6 py-[13px] rounded-btn no-underline hover:bg-[#f0f4f8] transition-colors"
          >
            Visit our YouTube channel
          </a>
        </div>
      </div>
    </section>
  )
}
