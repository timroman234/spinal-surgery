export default function ConsultationCTA() {
  return (
    <section className="bg-navy py-[60px] px-9 text-center">
      <div className="max-w-[680px] mx-auto">
        <h2
          className="font-heading font-extrabold text-white mb-3"
          style={{ fontSize: 36, lineHeight: 1.08, letterSpacing: '-0.01em' }}
        >
          Request your free consultation
        </h2>
        <p className="text-[16.5px] leading-[1.6] text-dark-text mb-[26px]">
          Speak directly with patient consultant{' '}
          <strong className="text-white">Gregory Pope</strong>. Get a transparent quote and have
          your questions answered before you decide.
        </p>
        <div className="flex gap-[13px] justify-center flex-wrap">
          <a
            href="tel:+17724198061"
            className="bg-cyan text-cta-text font-heading font-bold text-[15px] px-7 py-[15px] rounded-btn no-underline hover:bg-[#1591bf] transition-colors"
          >
            Call 1-772-419-8061
          </a>
          <a
            href="mailto:gregorypope@spinalsurgerymexico.com"
            className="border border-white/30 text-white font-heading font-bold text-[15px] px-[26px] py-[15px] rounded-btn no-underline hover:bg-white/[0.06] transition-colors"
          >
            gregorypope@spinalsurgerymexico.com
          </a>
        </div>
      </div>
    </section>
  )
}
