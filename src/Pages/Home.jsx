import React from 'react'
import Header from '../Components/Header'
import Sp from '../Components/Sp'
import Card from '../Components/Card'
import i1 from '../img/i1.png'
import i2 from '../img/i2.png'
import i3 from '../img/i3.png'
import i4 from '../img/i4.png'

const Home = () => {
  return (<>

    <section className='relative'>
        <div className="w-full h-[60vw] min-h-60 max-h-175 overflow-hidden">{<img className='w-full object-cover -translate-y-[15%] z-0' src={i1}/>}</div>

        <div className="px-4 sm:px-10 lg:px-15 py-6 z-10 absolute top-[20%] sm:top-[30%] lg:top-[35%]">

              <h1 className="z-2 text-[#caf300] text-2xl sm:text-[32px] lg:text-[40px] font-bold ft">BAVARIA SPORT</h1>
              <p className="z-10 text-white mt-3 sm:mt-5 font-bold text-sm sm:text-[18px] lg:text-[22px] max-w-[90vw] sm:max-w-150 lg:max-w-180">نحن لا نصنع المعدات فقط، نحن نهندس الأداء. بافاريا سبورت هي الوجهة الأولى لنخبة الرياضيين الذين يسعون للوصول إلى آفاق جديدة من التميز والسرعة.</p>

              <div className="flex gap-3 sm:gap-5 mt-3 sm:mt-4 flex-wrap">
                  <button className="px-4 py-3 sm:p-5 bg-[#a8c40a] font-bold rounded-xs hover:bg-[#caf300] duration-300 text-sm sm:text-base">اكتشف مجموعتنا</button>
                  <button className="text-white border border-amber-50 px-6 sm:px-10 py-3 sm:py-5 rounded-xs hover:bg-gray-950 duration-300 text-sm sm:text-base">قصتنا</button>
              </div>

        </div>

        
    </section>

    <section className="px-4 sm:px-10 lg:px-15 py-10 my-15">

      <div className="flex flex-col gap-5">

          <div className="flex flex-col md:flex-row gap-5">

            <div className="p-8 bg-[#1e2021] rounded sh hover:bg-[#282a2b] duration-300 w-full md:max-w-200">

              <p className="text-[#caf300] font-bold">تراثنا</p>

              <h2 className='font-bold text-3xl text-white my-5'>هندسة الدقة الرياضية</h2>

              <p className="text-[20px] text-white">بدأت رحلة بافاريا سبورت من شغف عميق بالتميز التقني. نحن نجمع بين التكنولوجيا المتطورة والتصميم المريح لنقدم منتجات تتحدى حدود المستحيل. كل قطعة في مجموعتنا تخضع لاختبارات صارمة لضمان أعلى معايير الجودة والمتانة في أصعب الظروف الرياضية.</p>
           
            </div>

            <div className="p-8 bg-[#1e2021] hover:bg-[#282a2b] sh border-l-5 border-[#caf300] duration-300 rounded w-full md:max-w-120">

                <div className=""><svg width="40px" height="40px" viewBox="0 0 24 24" stroke-width="1.5" fill="none" xmlns="http://www.w3.org/2000/svg" color="#caf300"><path d="M3 13C6.6 5 17.4 5 21 13" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 17C10.3431 17 9 15.6569 9 14C9 12.3431 10.3431 11 12 11C13.6569 11 15 12.3431 15 14C15 15.6569 13.6569 17 12 17Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></div>

                <h2 className="font-bold text-3xl text-white my-5">رؤيتنا</h2>

                <p className="text-[20px] text-white">أن نكون المعيار العالمي للأداء الرياضي المتميز، حيث تلتقي التكنولوجيا مع الإرادة البشرية لتغيير مفهوم الرياضة.</p>

            </div>

          </div>

          <div className="flex flex-col md:flex-row gap-5">

            <div className="p-8 bg-[#1e2021] hover:bg-[#282a2b] sh border-r-5 border-[#caf300] duration-300 rounded w-full md:max-w-120">

                <h2 className="font-bold text-3xl text-white my-5">مهمتنا</h2>

                 <p className="text-[20px] text-white">تمكين الرياضيين بالأدوات التي تمنحهم الأفضلية التنافسية، مع الحفاظ على روح الابتكار والاستدامة في كل خطوة.</p>

            </div>

            <div className="p-8 bg-[#1e2021] rounded sh hover:bg-[#282a2b] duration-300 w-full md:max-w-200">

                 <h2 className="font-bold text-3xl text-white my-5">ما نقدمه</h2>

              <div className="grid grid-cols-2 gap-y-5">

                  <div className="">{<Sp p1="جودة احترافية" p2="معايير هندسية صارمة." icon={<svg  width="35px" height="35px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" color="#caf300" stroke-width="1.5"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 1.25C6.06294 1.25 1.25 6.06294 1.25 12C1.25 17.9371 6.06294 22.75 12 22.75C17.9371 22.75 22.75 17.9371 22.75 12C22.75 6.06294 17.9371 1.25 12 1.25ZM7.53044 11.9697C7.23755 11.6768 6.76268 11.6768 6.46978 11.9697C6.17689 12.2626 6.17689 12.7374 6.46978 13.0303L9.46978 16.0303C9.76268 16.3232 10.2376 16.3232 10.5304 16.0303L17.5304 9.03033C17.8233 8.73744 17.8233 8.26256 17.5304 7.96967C17.2375 7.67678 16.7627 7.67678 16.4698 7.96967L10.0001 14.4393L7.53044 11.9697Z" fill="#caf300"></path></svg>}/>}</div>

                  <div className="">{<Sp p1="تصاميم ديناميكية" p2="نسيابية كاملة مع الحركة." icon={<svg width="30px" height="30px" viewBox="0 0 24 24" stroke-width="1.5" fill="none" xmlns="http://www.w3.org/2000/svg" color="#caf300"><path d="M13 10V3L5 14H11V21L19 10H13Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>}/>}</div>

                  <div className="">{<Sp p1="دعم المشاهير" p2="صميمات حصرية للنجوم." icon={<svg width="30px" height="30px" viewBox="0 0 24 24" stroke-width="1.5" fill="none" xmlns="http://www.w3.org/2000/svg" color="#caf300"><path d="M7 18V17C7 14.2386 9.23858 12 12 12V12C14.7614 12 17 14.2386 17 17V18" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M1 18V17C1 15.3431 2.34315 14 4 14V14" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M23 18V17C23 15.3431 21.6569 14 20 14V14" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M4 14C5.10457 14 6 13.1046 6 12C6 10.8954 5.10457 10 4 10C2.89543 10 2 10.8954 2 12C2 13.1046 2.89543 14 4 14Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M20 14C21.1046 14 22 13.1046 22 12C22 10.8954 21.1046 10 20 10C18.8954 10 18 10.8954 18 12C18 13.1046 18.8954 14 20 14Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>}/>}</div>

                  <div className="">{<Sp p1="تكنولوجيا ذكية" p2="دمج البيانات مع الأداء." icon={<svg width="30px" height="30px" viewBox="0 0 24 24" stroke-width="1.5" fill="none" xmlns="http://www.w3.org/2000/svg" color="#caf300"><path d="M19 22H7M5 22H7M7 22V19" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M19 16H10" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16 2L12 2" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M12 7C9 7 7 8 7 11V13" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M16 4.6V11.4C16 11.7314 15.7314 12 15.4 12H12.6C12.2686 12 12 11.7314 12 11.4V4.6C12 4.26863 12.2686 4 12.6 4H15.4C15.7314 4 16 4.26863 16 4.6Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><path d="M7 19C5.34315 19 4 17.6569 4 16C4 14.3431 5.34315 13 7 13C8.65685 13 10 14.3431 10 16C10 17.6569 8.65685 19 7 19Z" stroke="#caf300" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg>}/>}</div>
              
              </div>
          </div>

          </div>

      </div>


    </section>


    <section className="px-4 sm:px-10 lg:px-15 py-10 mt-15">

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-center">منظومة بافاريا سبورت <div className='w-30 h-1 bg-[#caf300] mx-auto mt-5'></div></h2>

      <div className="mt-15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-20 mx-auto w-fit">

        <div className="max-w-75">{<Card srce={i4} hh='عالم الكرات' p='كرات مصممة هندسياً لثبات هوائي لا يضاهى ودقة مثالية في التصويب.'/>}</div>
        <div className="max-w-75">{<Card srce={i2} hh='الفروسية' p='معدات تجمع بين الأصالة والابتكار لتعزيز الاتصال بين الفارس والجواد.'/>}</div>
        <div className="max-w-75">{<Card srce={i3} hh='المعدات التقنية' p='آلات رياضية احترافية مصنعة من مواد فضائية لضمان أقصى كفاءة تدريبية.'/>}</div>

      </div>

    </section>
  
 </> )
}

export default Home