import Image from 'next/image'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export default function ConciergeSection() {
  return (
    <section
      className="bg-section-bg py-[54px] px-9"
      style={{ borderTop: '1px solid #e6ebf0' }}
    >
      <div
        className="max-w-[1128px] mx-auto grid gap-10 items-center"
        style={{ gridTemplateColumns: '1fr 1fr' }}
      >
        {/* Left: copy */}
        <div>
          <SectionEyebrow className="mb-3">Easy to reach</SectionEyebrow>
          <h2
            className="font-heading font-extrabold text-ink mb-3"
            style={{ fontSize: 30, lineHeight: 1.1, letterSpacing: '-0.01em' }}
          >
            Concierge travel to San Miguel de Allende
          </h2>
          <p className="text-[16px] leading-[1.6] text-body m-0">
            Fly into Querétaro or Mexico City and our team handles airport transfer, scheduling,
            and a comfortable recovery stay in beautiful San Miguel de Allende.
          </p>
        </div>

        {/* Right: image with floating pill */}
        <div
          className="relative rounded-img overflow-hidden shadow-img flex items-center justify-center"
          style={{ aspectRatio: '16/9' }}
        >
          <Image
            src="/images/san-miguel.jpg"
            alt="Parroquia de San Miguel Arcángel and El Jardín at dusk in San Miguel de Allende"
            fill
            className="object-cover"
            loading="lazy"
          />
          {/* Gradient overlay */}
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg,rgba(6,24,43,0) 55%,rgba(6,24,43,.45))' }}
          />
          {/* Floating pill */}
          <div
            className="relative bg-white rounded-pill shadow-pill font-heading font-extrabold text-navy"
            style={{ padding: '14px 22px', fontSize: 18 }}
          >
            ✈ San Miguel de Allende
          </div>
        </div>
      </div>
    </section>
  )
}
