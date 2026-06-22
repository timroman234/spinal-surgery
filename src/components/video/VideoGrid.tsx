import type { VideoData } from '@/data/videos'
import VideoCard from './VideoCard'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

interface VideoGridProps {
  videos: VideoData[]
  showHeader?: boolean
}

export default function VideoGrid({ videos, showHeader = false }: VideoGridProps) {
  return (
    <div>
      {showHeader && (
        <div className="flex items-end justify-between mb-[26px] flex-wrap gap-[14px]">
          <div>
            <SectionEyebrow className="mb-3">What our patients say</SectionEyebrow>
            <h2 className="font-heading font-extrabold text-[36px] leading-[1.05] tracking-[-0.01em]">
              Patient video testimonials
            </h2>
          </div>
          <div className="text-[13.5px] text-body-muted max-w-[330px] text-right">
            24 testimonials available —{' '}
            <strong className="text-deep-text">none load until you press play</strong>, keeping the page fast.
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v, i) => (
          <VideoCard key={i} {...v} />
        ))}
      </div>
    </div>
  )
}
