import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-deep-navy px-9 py-[34px] flex items-center justify-between">
      <Image
        src="/images/logo-ssm.png"
        alt="Spinal Surgery México"
        width={120}
        height={44}
        style={{ height: 44, width: 'auto' }}
      />
      <p className="text-[#8ba0b4] text-[13px] m-0">
        © 2026 Spinal Surgery México · Dr. Mario Salmon · 1-772-419-8061
      </p>
    </footer>
  )
}
