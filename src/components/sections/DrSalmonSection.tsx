import Image from 'next/image'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

const credentials = [
  { label: 'Board-certified', sub: 'Neurosurgery' },
  { label: 'Hospital privileges', sub: 'Accredited centers' },
  { label: '30+ years', sub: 'Clinical experience' },
]

export default function DrSalmonSection() {
  return (
    <section className="bg-navy py-[66px] px-9">
      <div
        className="max-w-[1128px] mx-auto grid gap-12 items-center"
        style={{ gridTemplateColumns: '.8fr 1.2fr' }}
      >
        {/* Portrait */}
        <div
          className="relative rounded-img"
          style={{
            aspectRatio: '4/5',
            background: 'repeating-linear-gradient(135deg,#16345a 0 14px,#1b3d63 14px 28px)',
          }}
        >
          <Image
            src="/images/dr-salmon.jpg"
            alt="Dr. Mario Salmon, neurosurgeon"
            fill
            className="object-cover rounded-img"
            style={{ objectPosition: '50% 28%' }}
            loading="lazy"
          />
        </div>

        {/* Credentials */}
        <div>
          <SectionEyebrow color="cyan" className="mb-[14px]">
            A leader in neurosurgical excellence
          </SectionEyebrow>
          <h2
            className="font-heading font-extrabold text-white mb-4"
            style={{ fontSize: 38, lineHeight: 1.06, letterSpacing: '-0.01em' }}
          >
            Personalized care with Dr. Mario Salmon
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-dark-text mb-6">
            In private practice as a neurosurgeon since 1995, Dr. Salmon holds hospital
            privileges at internationally accredited facilities and personally guides each
            international patient from first consult through recovery.
          </p>
          <div className="grid grid-cols-3 gap-[18px]">
            {credentials.map((c) => (
              <div key={c.label} className="border-t-2 border-cyan pt-3">
                <div className="font-heading font-bold text-[15px] text-white">{c.label}</div>
                <div className="text-[13px] text-dark-muted mt-[3px]">{c.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
