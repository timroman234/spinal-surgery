import Image from 'next/image'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import CheckList from '@/components/ui/CheckList'
import Button from '@/components/ui/Button'

export default function SpaSection() {
  return (
    <section className="bg-section-bg py-[66px] px-9">
      <div
        className="max-w-[1128px] mx-auto grid gap-10 items-center"
        style={{ gridTemplateColumns: '1.05fr .95fr' }}
      >
        {/* Image */}
        <div className="relative rounded-img overflow-hidden shadow-img" style={{ aspectRatio: '16/10' }}>
          <Image
            src="/images/spa-room.png"
            alt="Spa Club Casa Marino recovery retreat in San Miguel de Allende"
            fill
            className="object-cover"
            loading="lazy"
          />
        </div>

        {/* Copy */}
        <div>
          <SectionEyebrow className="mb-[14px] tracking-[.16em]">
            Spa Club Casa Marino
          </SectionEyebrow>
          <h2
            className="font-heading font-extrabold text-ink mb-4"
            style={{ fontSize: 36, lineHeight: 1.07, letterSpacing: '-0.01em' }}
          >
            Recover in comfort at our private retreat
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-body mb-[22px]">
            Recovery is serene and supervised at Spa Club Casa Marino — a private retreat in
            San Miguel de Allende reserved exclusively for our patients. From daily monitoring
            to specialized therapy, every detail of your post-op recovery is managed by our
            dedicated staff so you heal in comfort.
          </p>
          <CheckList
            className="mb-[26px]"
            items={[
              "Exclusively for Dr. Salmon's patients",
              'Daily monitoring & specialized therapy',
              'Pampered by experienced on-site staff',
            ]}
          />
          <Button href="/recovery" variant="secondary">
            Recovery retreat
          </Button>
        </div>
      </div>
    </section>
  )
}
