import HorseCard from '../Components/HorseCard'
import i23 from '../img/i23.png'
import i24 from '../img/i24.png'
import i25 from '../img/i25.png'
import i26 from '../img/i26.png'
import i27 from '../img/i27.png'
import i28 from '../img/i28.png'
import i29 from '../img/i29.png'
import i30 from '../img/i30.png'

const Horse = () => {
  return (
    <main className="min-h-screen" style={{ fontFamily: "'IBM Plex Sans', sans-serif", backgroundColor: '#121415', color: '#e2e2e3' }}>

      {/* Hero Section */}
      <section className="relative h-[870px] w-full flex items-center overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${i23})`
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121415] via-[#12141566] to-transparent" />
          <div className="absolute inset-0 bg-[#12141533]" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-15 max-w-4xl -mt-64">

          <span className="inline-block bg-[#caf300] text-[#2a3400] px-4 py-1  font-semibold mb-4 rounded-full tracking-widest uppercase">
            تجهيزات النخبة
          </span>

          <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
            عالم الفروسية<br />
            <span className="text-[#b0d500]">حيث يلتقي النبل بالأداء</span>
          </h1>

          <p className="text-lg text-[#c6c6c9] max-w-2xl">
            نقدم لك أرقى معدات الفروسية المصممة بمهارة هندسية دقيقة لتلبي تطلعات الفرسان المحترفين. قوة، توازن، وفخامة لا تضاهى.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="hover:bg-[#caf300] text-[#2a3400] px-10 py-4 text-lg font-semibold rounded-sm flex items-center gap-2 active:scale-95 transition-all duration-300 bg-[#b0d500]">
              تسوق المجموعة
              <span className="material-symbols-outlined text-base"></span>
            </button>
            <button className="border border-[#8f9378] text-white px-10 py-4 text-lg font-semibold rounded-sm hover:bg-[#282a2b] transition-all duration-300">
              تجهيز الإسطبلات
            </button>
          </div>

        </div>
      </section>

      <section className="px-12 py-16 bg-[#121415]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* Main Featured: large left card */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl border border-[#444932] bg-[#1a1c1d]">
            <div
              className="w-full h-[500px] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${i24})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-10 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white">السروج الاحترافية</h3>
              <p className="text-[#c6c6c9] text-base mt-2 max-w-md">تكنولوجيا توزيع الوزن المتطورة لراحة الفارس والجواد.</p>
              <a href="#" className="mt-3 bg-[#a8c40a] duration-300 p-3 text-xl w-fit rounded text-black font-semibold inline-flex items-center gap-1 group-hover:bg-[#caf300]">
                اكتشف المجموعة <span className="material-symbols-outlined text-base"></span>
              </a>
            </div>
          </div>

          {/* Top right: Helmets */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl border border-[#444932] bg-[#1a1c1d]">
            <div
              className="w-full h-full min-h-[300px] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${i25})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
              <h3 className="text-2xl font-semibold text-white">خوذات الحماية</h3>
              <p className="text-[#c6c6c9] text-base mt-2">أقصى معايير السلامة بتصميمات إنسيابية.</p>
            </div>
          </div>

          {/* Bottom left: Boots */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl border border-[#444932] bg-[#1a1c1d]">
            <div
              className="w-full h-full min-h-[300px] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${i26})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-6 flex flex-col justify-end">
              <h3 className="text-2xl font-semibold text-white">أحذية الركوب</h3>
              <p className="text-[#c6c6c9] text-base mt-2">ثبات وأناقة في الميدان.</p>
            </div>
          </div>

          {/* Bottom right: Grooming Kits */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl border border-[#444932] bg-[#1a1c1d]">
            <div
              className="w-full h-full min-h-[300px] bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: `url(${i27})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-10 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white">أطقم العناية</h3>
              <p className="text-[#c6c6c9] text-base mt-2">أدوات احترافية للحفاظ على صحة وجمال خيلك.</p>
            </div>
          </div>

        </div>
      </section>

      {/* Telemetry / Stats Section */}
      <section className="px-12 py-16 bg-[#0c0e0f] border-y border-[#444932]">
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16">

          {/* Left: Text & Stats */}
          <div className="w-full md:w-1/2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#caf300] rounded-full animate-pulse" />
              <span className="text-[#caf300] text-sm font-semibold uppercase tracking-widest">Live Engineering</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              أداء مراقب بدقة
            </h2>

            <p className="text-lg text-[#c6c6c9]">
              نستخدم بيانات القياس عن بعد لتطوير معدات تقلل من إجهاد الجواد وتزيد من استجابة الفارس. تكنولوجيا بافاريا في خدمة الأصالة.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="p-6 border-r-2 border-[#caf300] bg-[#1a1c1d] hover:bg-[#1e2021] hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] hover:-translate-y-1 transition-all duration-300 cursor-default">
                <span className="text-[#c6c6c9] text-xs font-semibold block mb-1 uppercase tracking-wider">توزيع الضغط</span>
                <span className="text-3xl text-white font-mono font-bold group-hover:text-[#caf300] transition-colors duration-300">98.4%</span>
              </div>
              <div className="p-6 border-r-2 border-[#caf300] bg-[#1a1c1d] hover:bg-[#1e2021] hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] hover:-translate-y-1 transition-all duration-300 cursor-default">
                <span className="text-[#c6c6c9] text-xs font-semibold block mb-1 uppercase tracking-wider">مقاومة الهواء</span>
                <span className="text-3xl text-white font-mono font-bold transition-colors duration-300">-12%</span>
              </div>
              <div className="p-6 border-r-2 border-[#caf300] bg-[#1a1c1d] hover:bg-[#1e2021] hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] hover:-translate-y-1 transition-all duration-300 cursor-default">
                <span className="text-[#c6c6c9] text-xs font-semibold block mb-1 uppercase tracking-wider">كفاءة السرج</span>
                <span className="text-3xl text-white font-mono font-bold transition-colors duration-300">99.1%</span>
              </div>
              <div className="p-6 border-r-2 border-[#caf300] bg-[#1a1c1d] hover:bg-[#1e2021] hover:shadow-[0_0_15px_rgba(202,243,0,0.2)] hover:-translate-y-1 transition-all duration-300 cursor-default">
                <span className="text-[#c6c6c9] text-xs font-semibold block mb-1 uppercase tracking-wider">سرعة الاستجابة</span>
                <span className="text-3xl text-white font-mono font-bold transition-colors duration-300">0.3s</span>
              </div>
            </div>
          </div>

          {/* Right: Spinning Circle Image */}
          <div className="w-full md:w-1/2 flex items-center justify-center">
            <div className="relative w-80 h-80 md:w-[420px] md:h-[420px] flex items-center justify-center">

              {/* Outer spinning dashed ring */}
              <div
                className="absolute inset-0 border-2 border-dashed border-[#caf300]/30 rounded-full"
                style={{ animation: 'spin 20s linear infinite' }}
              />

              {/* Inner static ring */}
              <div className="absolute inset-4 border border-[#444932] rounded-full" />

              {/* Corner accent dots */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#caf300] rounded-full" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#caf300] rounded-full" />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#caf300] rounded-full" />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-[#caf300] rounded-full" />

              {/* Image inside circle */}
              <div
                className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-cover bg-center border-4 border-[#333536]"
                style={{
                  backgroundImage: "url('https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800&q=80')"
                }}
              />

              {/* Live badge */}
              <div className="absolute bottom-8 right-4 bg-[#1e2021] border border-[#caf300]/40 px-3 py-1 rounded-full flex items-center gap-2">
                <div className="w-2 h-2 bg-[#caf300] rounded-full animate-pulse" />
                <span className="text-[#caf300] text-xs font-semibold tracking-widest">LIVE</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Products Section */}
      <section className="px-12 py-16 bg-[#121415] overflow-hidden">

        {/* Section Header */}
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white">مجموعة النخبة لعام 2024</h2>
            <p className="text-[#c6c6c9] text-base mt-2">أحدث ما توصلت إليه معاملنا في مدينة ميونخ.</p>
          </div>
          <div className="flex gap-2">
            <button className="w-12 h-12 rounded-full border border-[#444932] flex items-center justify-center text-white hover:bg-[#caf300] hover:text-[#2a3400] transition-all duration-300">
              <span className="material-symbols-outlined"></span>
            </button>
            <button className="w-12 h-12 rounded-full border border-[#444932] flex items-center justify-center text-white hover:bg-[#caf300] hover:text-[#2a3400] transition-all duration-300">
              <span className="material-symbols-outlined"></span>
            </button>
          </div>
        </div>

        {/* Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <HorseCard
            src={i28}
            h1='سرج "أفانت غارد"'
            alt="سرج دريساج احترافي بتقنية ألياف الكربون."
            price="$2,850"
            isNew
          />
          <HorseCard
            src={i29}
            h1='قفازات "تيتان-جريب"'
            alt="تحكم مطلق مع مسامات تهوية ذكية."
            price="$145"
          />
          <HorseCard
            src={i30}
            h1='ركابات "فيرتكس"'
            alt="نظام امتصاص صدمات متطور للمفاصل."
            price="$420"
          />
        </div>

      </section>

    </main>
  )
}

export default Horse
