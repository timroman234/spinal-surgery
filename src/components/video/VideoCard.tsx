'use client'

import { useState } from 'react'
import type { VideoData } from '@/data/videos'

export default function VideoCard({ id, title, subtitle }: VideoData) {
  const [loaded, setLoaded] = useState(false)

  function handleThumbError(e: React.SyntheticEvent<HTMLImageElement>) {
    const img = e.currentTarget
    if (!img.dataset.fb && id) {
      img.dataset.fb = '1'
      img.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`
    }
  }

  return (
    <div
      onClick={() => setLoaded(true)}
      className="cursor-pointer bg-white border border-card-border rounded-card overflow-hidden shadow-card"
    >
      {/* Video area */}
      <div
        className="relative"
        style={{ aspectRatio: '16/9', background: 'repeating-linear-gradient(135deg,#15324c 0 13px,#1a3b59 13px 26px)' }}
      >
        {!loaded && (
          <>
            {/* Thumbnail image (only if video has an ID) */}
            {id && (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://img.youtube.com/vi/${id}/maxresdefault.jpg`}
                  onError={handleThumbError}
                  alt={title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg,rgba(5,18,31,0) 45%,rgba(5,18,31,.5))' }}
                />
              </>
            )}

            {/* Red play button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="flex items-center justify-center rounded-full"
                style={{
                  width: 56,
                  height: 56,
                  background: '#c4362e',
                  boxShadow: '0 6px 18px rgba(0,0,0,.35)',
                }}
              >
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: '18px solid #fff',
                    borderTop: '11px solid transparent',
                    borderBottom: '11px solid transparent',
                    marginLeft: 4,
                  }}
                />
              </div>
            </div>

            {/* Badge */}
            <div
              className="absolute left-[10px] top-[10px] text-nav-text rounded-[4px] px-[7px] py-[3px]"
              style={{ background: 'rgba(5,18,31,.72)', font: '500 10px ui-monospace,monospace' }}
            >
              thumbnail · 0 KB video
            </div>
          </>
        )}

        {loaded && id && (
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        )}

        {loaded && !id && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[10px]" style={{ background: '#05121f' }}>
            <div style={{ width: 0, height: 0, borderLeft: '20px solid #19a3d6', borderTop: '12px solid transparent', borderBottom: '12px solid transparent' }} />
            <div className="font-heading font-semibold text-[12px] text-nav-text">Player loaded on demand</div>
            <div className="w-[62%] h-[4px] rounded-sm overflow-hidden" style={{ background: 'rgba(255,255,255,.15)' }}>
              <div className="h-full w-[38%] bg-cyan" style={{ transformOrigin: 'left', animation: 'ssm-bar 1.1s ease both' }} />
            </div>
          </div>
        )}
      </div>

      {/* Card text */}
      <div className="px-[14px] pt-[13px] pb-[15px]">
        <div className="font-heading font-bold text-[14.5px] leading-[1.3] text-ink">{title}</div>
        <div className="text-[12.5px] text-body-muted mt-1">{subtitle}</div>
      </div>
    </div>
  )
}
