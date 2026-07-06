import { useEffect } from 'react'
import AdvCard from '../Components/AdvCard'
import BikeCard from '../Components/BikeCard'
import i34 from '../img/i34.png'
import i35 from '../img/i35.png'
import i36 from '../img/i36.png'
import i37 from '../img/i37.png'
import i38 from '../img/i38.png'
import i39 from '../img/i39.png'
import i40 from '../img/i40.png'
import i41 from '../img/i41.png'
import i42 from '../img/i42.png'
import i43 from '../img/i43.png'
import i44 from '../img/i44.png'
import i45 from '../img/i45.png'
import i46 from '../img/i46.png'
import i47 from '../img/i47.png'
import i48 from '../img/i48.png'
import i49 from '../img/i49.png'
import i50 from '../img/i50.png'
import i51 from '../img/i51.png'
import i52 from '../img/i52.png'
import i53 from '../img/i53.png'
import i54 from '../img/i54.png'
import i55 from '../img/i55.png'
import i56 from '../img/i56.png'
import i57 from '../img/i57.png'

const Adv = () => {

  // Parallax scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const parallax = document.querySelector('.parallax-bg')
      if (parallax) {
        parallax.style.transform = `translateY(${window.pageYOffset * 0.4}px)`
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", backgroundColor: '#121415', color: '#e2e2e3' }}>

      {/* Hero Section */}
      <section className="relative h-[819px] flex items-center justify-center overflow-hidden">

        {/* Parallax Background */}
        <div
          className="parallax-bg absolute inset-0 z-0 opacity-60 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?w=1600')"
          }}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121415] via-transparent to-[#12141580] z-10" />

        {/* Content */}
        <div className="relative z-20 text-center px-4">

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
            رياضات المغامرة
          </h1>

          <p className="text-lg text-[#c6c6c9] max-w-2xl mx-auto">
            تجاوز الحدود مع معدات مصممة لتحمل أصعب الظروف. دقة هندسية لأداء لا يضاهى في القمم والمنحدرات.
          </p>

          <div className="mt-10 flex gap-4 justify-center">
            <button className="hover:bg-[#caf300] text-[#2a3400] px-10 py-4 text-md font-bold uppercase tracking-widest active:scale-90 transition-all duration-300 bg-[#b0d500]">
              اكتشف المجموعة
            </button>
            <button className="border border-[#444932] text-white px-10 py-4 text-md font-bold uppercase tracking-widest active:scale-90 hover:bg-[#1e2021] transition-all duration-300">
              تواصل مع خبير
            </button>
          </div>

        </div>
      </section>

      {/* Bicycles Section */}
      <section className="max-w-screen-2xl mx-auto px-4 md:px-12 py-16">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 border-r-4 border-[#caf300] pr-4 max-[460px]:flex-col gap-y-5 max-[460px]:items-start">
          <div>
            <h2 className="text-3xl font-bold text-white">هندسة العجل</h2>
            <p className="text-[#c5c9ac] mt-1">دراجات جبلية وطرق مصممة للسرعة والتحمل</p>
          </div>
          <a href="#" className="text-[#caf300] text-xl font-bold flex items-center gap-1 hover:underline">
            رؤية الكل <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">

          {/* Main Featured: Mountain Bike */}
          <div className="md:col-span-8 bg-[#1e2021] border border-[#444932] relative group overflow-hidden h-[500px]">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${i34})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#121415] to-transparent p-10 flex flex-col justify-end">
              <span className="bg-[#caf300] text-[#2a3400] text-[10px] font-bold px-2 py-1 w-fit mb-2 uppercase tracking-widest rounded-2xl">
                PRO PERFORMANCE
              </span>
              <h3 className="text-2xl font-semibold text-white mb-1">Bavaria Apex MT-9</h3>
              <p className="text-[#c5c9ac] max-w-sm mb-4 text-sm">
                هيكل من ألياف الكربون مع نظام تعليق متطور للمسارات الوعرة.
              </p>
              <button className="border ronded border-[#caf300] text-[#caf300] px-6 py-2 text-sm font-semibold w-fit hover:bg-[#caf300] hover:text-[#2a3400] transition-all duration-300">
                عرض المواصفات
              </button>
            </div>
          </div>

          {/* Right column: 2 stacked cards */}
          <div className="md:col-span-4 flex flex-col gap-5">

            {/* Road Bike */}
            <div className="bg-[#1e2021] border border-[#444932] p-6 relative h-[240px] flex flex-col justify-between group overflow-hidden hover:border-[#caf300] transition-colors duration-300">
              <div
                className="absolute top-0 right-0 w-full h-full bg-cover bg-center opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                style={{ backgroundImage: "url('https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?w=1600')" }}
              />
              <div className="relative z-10">
                <h4 className="text-xl font-semibold text-white">Velocity Aero S-1</h4>
                <p className="text-xs text-[#c5c9ac] mt-1">انسيابية مطلقة للطرق السريعة</p>
              </div>
              <div className="relative z-10 text-[#caf300] font-bold text-lg">12,500 ر.س</div>
            </div>

            {/* Spare Parts */}
            <div className="bg-[#1e2021] border border-[#444932] p-6 relative h-[240px] flex flex-col justify-between group overflow-hidden hover:border-[#caf300] transition-colors duration-300">
              <div
                className="absolute top-0 right-0 w-full h-full bg-cover bg-center opacity-40 group-hover:opacity-80 transition-opacity duration-500"
                style={{ backgroundImage: `url(${i35})` }}
              />
              <div className="relative z-10">
                <h4 className="text-xl font-semibold text-white">Bavaria Sport X-Trail</h4>
                <p className="text-xs text-[#c5c9ac] mt-1">دراجة رياضية للمسارات الحديدية والطرق الوعرة</p>
              </div>
              <div className="relative z-10 text-[#caf300] font-bold text-lg">8,900 ر.س</div>
            </div>

          </div>
        </div>
      </section>

      {/* Our Bikes Section */}
      <section className="max-w-screen-2xl mx-auto px-4 md:px-12 py-16">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 border-r-4 border-[#caf300] pr-4 max-[460px]:flex-col gap-y-5 max-[460px]:items-start">
          <div>
            <h2 className="text-3xl font-bold text-white">دراجاتنا المميزة</h2>
            <p className="text-[#c5c9ac] mt-1">اختر دراجتك من أرقى الموديلات الاحترافية</p>
          </div>
          <a href="#" className="text-[#caf300] text-xl font-bold flex items-center gap-1 hover:underline ">
            رؤية الكل <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <BikeCard
            src={i36}
            name="Bavaria Apex MT-9"
            description="دراجة جبلية من ألياف الكربون بنظام تعليق متطور. مصممة لأصعب المسارات الوعرة بأعلى معايير الأداء."
            price="15,900 ر.س"
            isPremium
          />
          <BikeCard
            src={i37}
            name="Velocity Aero S-1"
            description="دراجة طريق إنسيابية بإطار خفيف الوزن وتروس احترافية للسرعات العالية على الطرق الملساء."
            price="12,500 ر.س"
          />
          <BikeCard
            src={i38}
            name="Bavaria Sport X-Trail"
            description="دراجة رياضية متعددة الاستخدامات مثالية للمسارات المختلطة بين الطرق المعبدة والمسالك الوعرة."
            price="8,900 ر.س"
          />
        </div>

      </section>

      {/* Bike Parts Section */}
      <section className="max-w-screen-2xl mx-auto px-4 md:px-12 py-16">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 border-r-4 border-[#caf300] pr-4 max-[460px]:flex-col gap-y-5 max-[460px]:items-start">
          <div>
            <h2 className="text-3xl font-bold text-white">قطع غيار الدراجات</h2>
            <p className="text-[#c5c9ac] mt-1">كل ما تحتاجه لتحديث دراجتك وصيانتها باحترافية</p>
          </div>
          <a href="#" className="text-[#caf300] text-xl font-bold flex items-center gap-1 hover:underline">
            رؤية الكل <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-4 gap-4 max-[600px]:grid-cols-1 max-[1200px]:grid-cols-3 max-[850px]:grid-cols-2">
          <AdvCard
            src={i39}
            title="تروس شيمانو احترافية"
            price="320 ر.س"
            badge="21 Speed"
          />
          <AdvCard
            src={i40}
            title="فرامل هيدروليكية"
            price="580 ر.س"
            badge="Disc Brake"
          />
          <AdvCard
            src={i41}
            title="إطارات مسارات وعرة"
            price="210 ر.س"
            badge="29 inch"
          />
          <AdvCard
            src={i42}
            title="نظام تعليق أمامي"
            price="950 ر.س"
            badge="120mm Travel"
          />
          <AdvCard
            src={i43}
            title="سلسلة كربون خفيفة"
            price="180 ر.س"
            badge="11 Speed"
          />
          <AdvCard
            src={i44}
            title="مقود هيدرو كربون"
            price="430 ر.س"
            badge="Aero Bar"
          />
          <AdvCard
            src={i45}
            title="دواسات ألومنيوم"
            price="145 ر.س"
            badge="Non-Slip"
          />
          <AdvCard
            src={i46}
            title="كمبيوتر دراجة ذكي"
            price="760 ر.س"
            badge="GPS + Sync"
          />
        </div>

      </section>

      {/* Camping Equipment Section */}
      <section className="max-w-screen-2xl mx-auto px-4 md:px-12 py-16">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 border-r-4 border-[#caf300] pr-4">
          <div>
            <h2 className="text-3xl font-bold text-white">معدات التخييم</h2>
            <p className="text-[#c5c9ac] mt-1">كل ما تحتاجه لتجربة تخييم لا تُنسى في قلب الطبيعة</p>
          </div>
          <a href="#" className="text-[#caf300] text-ءم font-bold flex items-center gap-1 hover:underline">
            رؤية الكل <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        <div className="grid grid-cols-4 gap-4 max-[600px]:grid-cols-1 max-[1200px]:grid-cols-3 max-[850px]:grid-cols-2">
          <AdvCard
            src="https://images.pexels.com/photos/1687845/pexels-photo-1687845.jpeg?w=400"
            title="خيمة كربون للعائلة"
            price="1,800 ر.س"
            badge="4 Person"
          />
          <AdvCard
            src={i47}
            title="كيس نوم حراري"
            price="650 ر.س"
            badge="-10°C"
          />
          <AdvCard
            src={i48}
            title="موقد غاز محمول"
            price="290 ر.س"
            badge="Ultralight"
          />
          <AdvCard
            src={i49}
            title="حقيبة ظهر تكتيكية"
            price="480 ر.س"
            badge="65L"
          />
          <AdvCard
            src={i50}
            title="مصباح شمسي LED"
            price="120 ر.س"
            badge="Solar"
          />
          <AdvCard
            src={i51}
            title="فلتر مياه ميداني"
            price="220 ر.س"
            badge="0.1 Micron"
          />
          <AdvCard
          src={i52}         title="سكين متعددة المهام"
            price="340 ر.س"
            badge="18 in 1"
          />
          <AdvCard
            src={i53}
            title="حصيرة نوم معزولة"
            price="175 ر.س"
            badge="Foam Pro"
          />
        </div>

      </section>
      
      {/* Climbing Gear Section */}
      <section className="max-w-screen-2xl mx-auto px-4 md:px-12 py-16">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-8 border-r-4 border-[#caf300] pr-4">
          <div>
            <h2 className="text-3xl font-bold text-white">معدات تسلق الجبال</h2>
            <p className="text-[#c5c9ac] mt-1">الأمان والقوة في كل خطوة نحو القمة</p>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-4 gap-4 max-[600px]:grid-cols-1 max-[1200px]:grid-cols-3 max-[850px]:grid-cols-2">
          <AdvCard
            src={i54}
            title="أحزمة أمان تكتيكية"
            price="850 ر.س"
            badge="In Stock"
          />
          <AdvCard
            src={i55}
            title="أحذية تسلق وعرة"
            price="1,200 ر.س"
            badge="Bestseller"
          />
          <AdvCard
            src={i56}
            title="حبال تسلق ديناميكية"
            price="450 ر.س"
            badge="50M / 10MM"
          />
          <AdvCard
            src={i57}
            title="خوذة حماية كربونية"
            price="520 ر.س"
            badge="Ultra Light"
          />
        </div>

      </section>

      <section className="max-w-screen-2xl mx-auto px-4 md:px-12 py-16">
        <div className="bg-[#1e2021] border border-[#444932] p-10 relative overflow-hidden">

          {/* Background glow blob */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#caf300]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">

            {/* Left: Text & Stats */}
            <div className="md:w-1/2 w-full">
              <h3 className="text-3xl font-bold text-white mb-4">تتبع أداءك في البرية</h3>
              <p className="text-[#c5c9ac] mb-8">
                اربط معداتك الذكية بتطبيقنا للحصول على بيانات حية لضغط الجو، الارتفاع، ومعدلات الجهد البدني في أصعب المسارات.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#121415]/50 p-4 border border-[#444932] hover:border-[#caf300] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] transition-all duration-300">
                  <span className="text-[10px] block text-[#c5c9ac] mb-1 uppercase tracking-wider">التسلق الحالي</span>
                  <span className="font-mono text-2xl text-[#caf300] font-bold">2,450 m</span>
                </div>
                <div className="bg-[#121415]/50 p-4 border border-[#444932] hover:border-[#caf300] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] transition-all duration-300">
                  <span className="text-[10px] block text-[#c5c9ac] mb-1 uppercase tracking-wider">درجة الانحدار</span>
                  <span className="font-mono text-2xl text-white font-bold">15.4%</span>
                </div>
                <div className="bg-[#121415]/50 p-4 border border-[#444932] hover:border-[#caf300] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] transition-all duration-300">
                  <span className="text-[10px] block text-[#c5c9ac] mb-1 uppercase tracking-wider">السرعة القصوى</span>
                  <span className="font-mono text-2xl text-[#caf300] font-bold">68 km/h</span>
                </div>
                <div className="bg-[#121415]/50 p-4 border border-[#444932] hover:border-[#caf300] hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] transition-all duration-300">
                  <span className="text-[10px] block text-[#c5c9ac] mb-1 uppercase tracking-wider">معدل ضربات القلب</span>
                  <span className="font-mono text-2xl text-white font-bold">142 bpm</span>
                </div>
              </div>
            </div>

            {/* Right: Map Widget */}
            <div className="md:w-1/2 w-full h-72 bg-[#121415] border border-[#444932] flex items-center justify-center relative overflow-hidden">
              {/* Dot grid background */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #caf300 1px, transparent 1px)', backgroundSize: '20px 20px' }}
              />
              {/* Animated pulse rings */}
              <div className="absolute w-32 h-32 rounded-full border border-[#caf300]/20 animate-ping" />
              <div className="absolute w-20 h-20 rounded-full border border-[#caf300]/30" />

              <div className="relative text-center">
                <span className="material-symbols-outlined text-6xl text-[#caf300] mb-2 block">explore</span>
                <p className="font-mono text-xs text-[#c5c9ac] uppercase tracking-widest">Global Sync Active</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <div className="w-2 h-2 bg-[#caf300] rounded-full animate-pulse" />
                  <span className="text-[#caf300] text-xs font-semibold">LIVE</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}

export default Adv
