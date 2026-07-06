import VIPCard from '../Components/VIPCard'
import i32 from'../img/i32.png'
import i33 from'../img/i33.png'

const Vip = () => {
  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", color: '#e2e2e3' }} className='px-15 bg-[#121415] py-15'>

      {/* Hero Section */}
      <section className="relative mb-16 overflow-hidden h-96 flex flex-col justify-end p-10 border border-[#444932] mx-4 md:mx-12  rounded-xl group cursor-default hover:border-[#FFD700]/50 transition-colors duration-500">

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"
            style={{
              backgroundImage: `url(${i32})`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121415] via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 space-y-4">

          <span className="inline-block px-4 py-1 bg-[#caf300] text-[#2a3400] font-bold text-sm rounded-full uppercase tracking-widest">
            خدمات حصرية
          </span>

          <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight leading-tight">
            تجربة الـ <span className="ft">VIP</span> المطلقة
          </h2>

          <p className="text-lg text-[#c5c9ac] max-w-2xl">
            أداء هندسي يلتقي بالرفاهية الحصرية. احصل على وصول غير مسبوق لأهم الأحداث الرياضية والمنتجات الموقعة يدوياً.
          </p>

        </div>
      </section>

      {/* Exclusive Inventory Grid */}
      <section className="mb-16 px-4 md:px-12">

        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h3 className="text-3xl font-bold text-white">مقتنيات النخبة</h3>
            <p className="text-[#c5c9ac] mt-1">قطع أصلية موقعة وقمصان رسمية مستخدمة في المباريات.</p>
          </div>
          <button className="text-[#caf300] font-bold flex items-center gap-1 hover:underline transition-all text-sm">
            عرض الكل <span className="material-symbols-outlined text-sm">chevron_left</span>
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <VIPCard
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5QyMfBTLNQebNqlTtt52djpMq8SUzNDTNiEMZuTK-t_iJvU7c4pwuRmhtftnDE3Vi3G_RNXvuAPWqcLnaxHjIRhPO42kdjkNahYX-Qlhl50Ra8Q-uluYG8ZskoZ3986HQI3tqcOQmoMbMmyQeG6eu83BPcVbHl0nqleWzYVDoe2WkRBaQxi00Q3_QWa3RXwrpkeJfR33h-U1XeUY6UODmg4NeybkrMx4dXbpXiUktych45dgESYec247eKNuwsRvq4nl1rgr64bvV"
            title="قميص موقع - طبعة محدودة"
            description="قميص أصلي موقع من قبل تشكيلة المنتخب الفائز بالبطولة."
            price="$2,499"
            badge="Exclusive Access"
            badgeType="gold"
          />
          <VIPCard
            src="https://images.pexels.com/photos/1661950/pexels-photo-1661950.jpeg?w=600"
            title="معدات حارس المرمى"
            description="قفازات أصلية من نهائي كأس السوبر، مع شهادة أصالة رسمية."
            price="$1,850"
            badge="Match Worn"
            badgeType="platinum"
          />
          <VIPCard
            src="https://images.pexels.com/photos/2385477/pexels-photo-2385477.jpeg?w=600"
            title='حذاء جري "سبرينت" موقع'
            description="حذاء أداء هندسي موقع من البطل الأولمبي الحالي."
            price="$3,200"
            badge="Elite Collection"
            badgeType="gold"
          />
        </div>

      </section>

      {/* Premium Event Booking */}
      <section className="mb-16 px-4 md:px-12 py-16 border-y border-[#444932] grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left: Text & Perks */}
        <div>
          <span className="text-[#FFD700] font-bold tracking-widest text-xs uppercase mb-3 block">
            خدمة الحجز المتميز
          </span>
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            مقاعد الصف الأول في انتظارك
          </h3>
          <p className="text-lg text-[#c5c9ac] mb-8">
            من سباقات الفورمولا 1 إلى نهائيات التنس العالمية، نوفر لك إمكانية حجز الأجنحة الخاصة والمقاعد الأكثر طلباً حول العالم.
          </p>

          {/* Perks */}
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-[#1a1c1d] border-r-4 border-[#FFD700] hover:bg-[#1e2021] hover:-translate-y-0.5 transition-all duration-300">
              <span className="material-symbols-outlined text-[#FFD700]">confirmation_number</span>
              <div>
                <p className="font-bold text-white">تذاكر البلاتينيوم</p>
                <p className="text-xs text-[#c5c9ac]">وصول كامل للأجنحة الخاصة وخدمات الضيافة.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#1a1c1d] border-r-4 border-[#E5E4E2] hover:bg-[#1e2021] hover:-translate-y-0.5 transition-all duration-300">
              <span className="material-symbols-outlined text-[#E5E4E2]">helicopter</span>
              <div>
                <p className="font-bold text-white">النقل الفاخر</p>
                <p className="text-xs text-[#c5c9ac]">خدمة نقل خاصة من وإلى مكان الحدث.</p>
              </div>
            </div>
          </div>

          <button className="mt-10 w-full md:w-auto bg-[#caf300] text-[#2a3400] px-16 py-4 font-bold text-lg hover:bg-[#b0d500] hover:scale-105 active:scale-95 transition-all duration-300">
            ابدأ الحجز الآن
          </button>
        </div>

        {/* Right: Image + Agent Badge */}
        <div className="relative">
          <div className="aspect-video bg-[#1e2021] rounded-xl overflow-hidden border border-[#FFD700]/30 shadow-2xl">
            <div
              className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-700"
              style={{
                backgroundImage: `url(${i33})`
              }}
            />
          </div>

          {/* VIP Agent Badge */}
          <div className="absolute -bottom-4 -left-4 bg-[#282a2b] p-4 border border-[#444932] flex items-center gap-3 shadow-xl max-[500px]:hidden">
            <div className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center shrink-0 rounded-xl">
              <span className="material-symbols-outlined text-[#1a1c1e]">verified</span>
            </div>
            <div>
              <p className="font-bold text-sm text-white">وكيل VIP مخصص</p>
              <p className="text-xs text-[#c5c9ac]">متاح 24/7 لخدمتكم</p>
            </div>
          </div>
        </div>

      </section>

      {/* Membership Section */}
      <section className=" px-4 md:px-12">
        <div className="bg-[#282a2b] p-10 rounded-xl border border-[#444932] relative overflow-hidden">

          {/* Background icon watermark */}
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[120px] text-white">military_tech</span>
          </div>

          {/* Glow blob */}
          <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-48 h-48 bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Content */}
          <div className="relative z-10 text-center max-w-3xl mx-auto space-y-4">
            <h3 className="text-3xl font-bold text-white">انضم إلى مجتمع بافاريا النخبة</h3>
            <p className="text-[#c5c9ac] text-base">
              احصل على الأولوية في الوصول إلى الإصدارات المحدودة وخدمات تخصيص المعدات الرياضية.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center pt-4">
              <button className="bg-[#E5E4E2] text-[#1a1c1e] px-10 py-3 font-bold rounded-sm hover:bg-white hover:shadow-[0_0_20px_rgba(229,228,226,0.3)] active:scale-95 transition-all duration-300">
                عضوية البلاتينيوم
              </button>
              <button className="border border-[#FFD700] text-[#FFD700] px-10 py-3 font-bold rounded-sm hover:bg-[#FFD700] hover:text-[#1a1c1e] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] active:scale-95 transition-all duration-300">
                عضوية الذهب
              </button>
            </div>

            {/* Perks row */}
            <div className="flex flex-wrap justify-center gap-6 pt-6 text-xs text-[#c5c9ac]">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[#FFD700] text-sm">check_circle</span>
                وصول مبكر للمنتجات
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[#FFD700] text-sm">check_circle</span>
                خصومات حصرية
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[#FFD700] text-sm">check_circle</span>
                دعوات لأحداث VIP
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[#FFD700] text-sm">check_circle</span>
                وكيل مخصص 24/7
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  )
}

export default Vip
