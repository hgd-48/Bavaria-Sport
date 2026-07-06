import BallCard from '../Components/BallCard'
import Checkdiv from '../Components/Checkdiv'
import Mark from '../Components/Mark'
import i6 from '../img/i6.png'
import i7 from '../img/i7.png'
import i8 from '../img/i8.png'
import i9 from '../img/i9.png'
import i10 from '../img/i10.png'
import i11 from '../img/i11.png'
import i13 from '../img/i13.png'
import i31 from '../img/i31.png'

const Ball = () => {
  return (
    <>

      {/* Hero Section */}
      <section className="relative overflow-hidden h-[500px] md:h-[590px] flex items-center">

        <div className="absolute inset-0">
          <img className="w-full h-full object-cover object-center max-[525px]:hidden" src={i13} alt="" />
          <img className="w-full h-full object-cover min-[526px]:hidden object-top -translate-y-50 max-[400px]:-translate-y-30" src={i31} alt="" />
        </div>
        <div className="absolute inset-0 bg-black opacity-40" />

        <div className="relative z-10 px-6 md:px-15 py-10 flex flex-col gap-5">
          <p className="text-[#caf300] text-lg md:text-2xl font-bold">Precision Engineering</p>
          <h1 className="text-4xl md:text-6xl font-bold text-white">عالم الكرات</h1>
          <p className="text-white text-base md:text-xl max-w-xl md:max-w-150">
            نقدم لكم النخبة من الكرات الرياضية المصممة بمعايير هندسية دقيقة للأداء الاحترافي. اختر سلاحك المفضل للملعب.
          </p>
          <div className="flex flex-wrap items-center gap-3 text-base md:text-lg">
            <button className="p-3 bg-[#94af0a] border border-black hover:bg-[#caf300] duration-300">
              استكشف المجموعة
            </button>
            <button className="p-3 hover:bg-gray-900 duration-300 border border-white text-white">
              دليل المقاسات
            </button>
          </div>
        </div>

      </section>

      {/* Main Content */}
      <section className="px-6 md:px-15 py-10 flex flex-col lg:flex-row gap-8 mt-8">

        {/* Sidebar */}
        <div className="w-full lg:w-72 lg:sticky lg:top-20 lg:self-start space-y-5">

          <div className="py-5 px-6 bg-[#1e2021] rounded sha">
            <p className="text-2xl font-bold text-white flex items-center gap-1 mb-2">
              <span className="w-1 h-5 bg-[#caf300] inline-block" /> التصنيفات
            </p>
            <Checkdiv title="الكل" />
            <Checkdiv title="كرة القدم" qnt="112" />
            <Checkdiv title="كرة السلة" qnt="84" />
            <Checkdiv title="التنس والريشة" qnt="24" />

            <div className="w-full h-[.5px] my-5 bg-gray-500" />

            <p className="text-2xl font-bold text-white flex items-center gap-1 mb-2">
              <span className="w-1 h-5 bg-[#caf300] inline-block" /> الماركات
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Mark p="Adidas" />
              <Mark p="Nike" />
              <Mark p="Wilson" />
              <Mark p="Spalding" />
              <Mark p="Puma" />
              <Mark p="Babolat" />
            </div>
          </div>

          <div className="p-5 bg-[#1e2021] sha shadow-[#caf300] min-h-[120px]">
            <div className="flex justify-between items-center">
              <p className="text-[#caf300] ft font-bold">REAL-TIME-DATA</p>
              <div className="w-3 h-3 bg-[#caf300] rounded-full" />
            </div>
            <div className="flex justify-between items-center text-white my-5">
              <p>متوسط المتانة</p>
              <p className="font-bold">98.2%</p>
            </div>
            <div className="w-full h-1 rounded bg-gray-950 overflow-hidden">
              <div className="w-[98%] h-full rounded bg-[#caf300]" />
            </div>
          </div>

        </div>

        {/* Products Grid */}
        <div className="flex-1">
          <p className="text-2xl text-white font-bold mb-5">المجموعة المميزة</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 max-[600px]:mx-auto w-fit">

            <div className="relative w-fit">
              <BallCard srce={i11} sp="ADIDAS PERFORMANCE" h="كرة دوري الأبطال برو" price="549.00 ر.س" style="scale-120 -translate-y-10" />
              <p className="absolute left-5 top-5 p-1 rounded-2xl text-[10px] ft font-bold bg-[#caf300]">PROFETIONAL</p>
            </div>
            <BallCard srce={i6}  sp="WILSON SPORTING"   h="كرة سلة إيفولوشن"         price="320.00 ر.س" style="foi duration-300" />
            <BallCard srce={i7}  sp="BABOLAT TECH"      h="مجموعة تنس المحترفين"      price="85.00 ر.س"  style="foi duration-300" />
            <BallCard srce={i8}  sp="BAVARIA ELITE"     h="كرة التمرين الهندسية"      price="210.00 ر.س" style="foi duration-300" />
            <BallCard srce={i9}  sp="MIKASA PRO"        h="كرة طائرة V200W"           price="475.00 ر.س" style="foi duration-300" />
            <BallCard srce={i10} sp="NIKE VAPOR"        h="كرة القدم الأمريكية فيبر"  price="285.00 ر.س" style="foi duration-300" />

          </div>
        </div>

      </section>

    </>
  )
}

export default Ball
