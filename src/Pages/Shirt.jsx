import { useState, useEffect } from 'react'

const brands = ['NIKE', 'ADIDAS', 'PUMA', 'UNDER ARMOUR', 'REEBOK', 'ASICS']

const MarqueeTrack = () => (
  <div className="flex shrink-0 items-center">
    {brands.map((b) => (
      <span key={b} className="text-[60px] font-bold uppercase text-[#8d90a2] ft px-8">{b}</span>
    ))}
  </div>
)

const Shirt = () => {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        if (seconds > 0) return { hours, minutes, seconds: seconds - 1 }
        if (minutes > 0) return { hours, minutes: minutes - 1, seconds: 59 }
        if (hours > 0) return { hours: hours - 1, minutes: 59, seconds: 59 }
        clearInterval(timer)
        return { hours: 0, minutes: 0, seconds: 0 }
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const pad = (n) => String(n).padStart(2, '0')

  return (
    <div style={{ backgroundColor: '#111415', color: '#e1e3e4' }}>

      {/* Special Offers Banner */}
      <section className="my-12 bg-[#abd600] text-black overflow-hidden py-12 relative">
        {/* Glow blob */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none" />

        <div className="px-6 max-w-[1280px] mx-auto flex flex-col md:flex-row-reverse items-center justify-between relative z-10 gap-8">

          {/* Left: Text */}
          <div className="text-right">
            <h2 className="text-[40px] font-black leading-none mb-2">عرض الـ 48 ساعة!</h2>
            <p className="text-xl font-medium opacity-80">خصومات تصل إلى 40% على جميع ملابس الضغط الحراري</p>
          </div>

          {/* Right: Countdown + CTA */}
          <div className="flex items-center gap-6">
            <div className="flex gap-4">
              <div className="bg-black text-white p-4 rounded-lg text-center min-w-[80px]">
                <div className="text-2xl font-bold">{pad(timeLeft.hours)}</div>
                <div className="text-[10px] uppercase">ساعة</div>
              </div>
              <div className="bg-black text-white p-4 rounded-lg text-center min-w-[80px]">
                <div className="text-2xl font-bold">{pad(timeLeft.minutes)}</div>
                <div className="text-[10px] uppercase">دقيقة</div>
              </div>
              <div className="bg-black text-white p-4 rounded-lg text-center min-w-[80px]">
                <div className="text-2xl font-bold">{pad(timeLeft.seconds)}</div>
                <div className="text-[10px] uppercase">ثانية</div>
              </div>
            </div>
            <button className="bg-black text-[#abd600] px-8 py-4 font-bold rounded-lg hover:bg-zinc-800 active:scale-95 transition-all shadow-xl">
              تفعيل الخصم
            </button>
          </div>

        </div>
      </section>

      {/* Dynamic Brand Section */}
      <section className="py-12 border-t border-[#434656]/30 overflow-hidden">
        <div className="flex opacity-20 animate-marquee">
          <MarqueeTrack />
          <MarqueeTrack />
        </div>
      </section>

    </div>
  )
}

export default Shirt
