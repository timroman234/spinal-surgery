import Image from 'next/image'
import Button from '@/components/ui/Button'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export default function HeroSection() {
  return (
    <section
      className="relative px-9 pt-[74px] pb-[78px] overflow-hidden"
      style={{
        background: 'radial-gradient(125% 120% at 78% -10%,#16436f 0%,#0a2440 52%,#06182b 100%)',
      }}
    >
      <div className="max-w-[1128px] mx-auto grid gap-10 items-center"
        style={{ gridTemplateColumns: '1.05fr .95fr' }}>
        {/* Left: copy */}
        <div>
          <SectionEyebrow pill className="mb-6">
            Affordable spinal surgery in Mexico
          </SectionEyebrow>

          <h1
            className="font-heading font-extrabold text-white m-0 mb-[18px]"
            style={{ fontSize: 53, lineHeight: 1.04, letterSpacing: '-0.015em' }}
          >
            Expert spinal &amp; neurosurgical care — at{' '}
            <span className="text-cyan">one-third the cost</span>
          </h1>

          <p className="text-[18px] leading-[1.55] text-dark-text m-0 mb-[30px] max-w-[530px]">
            Cutting-edge spinal treatment and personalized care with Dr. Mario Salmon —
            board-certified neurosurgical excellence for U.S. and Canadian patients in
            San Miguel de Allende, at a fraction of the price you&apos;d pay at home.
          </p>

          <div className="flex gap-[13px] items-center">
            <Button href="/contact" variant="primary" size="lg">
              Request a free consultation
            </Button>
            <Button href="#cost" variant="outline" size="lg">
              See cost comparison
            </Button>
          </div>
        </div>

        {/* Right: image panel */}
        <div
          className="relative rounded-hero overflow-hidden shadow-hero"
          style={{
            aspectRatio: '5/4',
            background: 'radial-gradient(125% 120% at 68% 6%,#16436f 0%,#0a2440 54%,#06182b 100%)',
          }}
        >
          <Image
            src="/images/spine-xray.png"
            alt="X-ray illustration of the human spine highlighted within the body"
            fill
            className="object-cover"
            style={{ objectPosition: '70% 42%' }}
            loading="lazy"
          />
          <Image
            src="/images/badge-banner.png"
            alt="One third the cost of the U.S. and Canada"
            width={138}
            height={138}
            className="absolute right-6 top-[42px]"
            style={{ width: 138, height: 'auto', filter: 'drop-shadow(0 8px 18px rgba(0,0,0,.4))' }}
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
