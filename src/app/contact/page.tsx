import type { Metadata } from 'next'
import SectionEyebrow from '@/components/ui/SectionEyebrow'

export const metadata: Metadata = { title: 'Contact Us — Spinal Surgery Mexico' }

export default function ContactPage() {
  return (
    <section className="bg-section-bg min-h-[60vh] py-24 px-9">
      <div className="max-w-[1128px] mx-auto">
        <SectionEyebrow className="mb-4">Get in touch</SectionEyebrow>
        <h1 className="font-heading font-extrabold text-[48px] text-ink mb-4">Contact Us</h1>
        <p className="text-[18px] text-body max-w-prose mb-6">
          Speak directly with patient consultant Gregory Pope.
        </p>
        <div className="flex flex-col gap-3">
          <a href="tel:+17724198061" className="text-cyan font-semibold text-[18px]">
            📞 1-772-419-8061
          </a>
          <a href="mailto:gregorypope@spinalsurgerymexico.com" className="text-cyan font-semibold text-[18px]">
            ✉ gregorypope@spinalsurgerymexico.com
          </a>
        </div>
      </div>
    </section>
  )
}
