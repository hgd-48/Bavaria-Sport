const Footer = () => {
  return (
    <footer className="bg-[#0c0f10] border-t border-[#434656]" style={{ fontFamily: "'IBM Plex Sans', sans-serif" }}>

      {/* Main Footer Content */}
      <div className="flex flex-col-reverse md:flex-row-reverse justify-between items-start py-12  px-10 max-w-[1280px] mx-auto gap-12">

        {/* Col 1: Quick Links */}
        <div className="space-y-4 text-right">
          <h4 className="text-white font-bold text-lg">روابط سريعة</h4>
          <ul className="space-y-2">
            {['الرئيسية', 'المنتجات', 'العروض', 'من نحن', 'تواصل معنا'].map((link) => (
              <li key={link}>
                <a href="#" className="text-[#8d90a2] hover:text-[#abd600] transition-colors duration-200 text-sm">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 2: Categories */}
        <div className="space-y-4 text-right">
          <h4 className="text-white font-bold text-lg">الفئات</h4>
          <ul className="space-y-2">
            {['كرة القدم', 'كمال الأجسام', 'السباحة', 'الجري', 'رياضات المغامرة', 'VIP'].map((cat) => (
              <li key={cat}>
                <a href="#" className="text-[#8d90a2] hover:text-[#abd600] transition-colors duration-200 text-sm">{cat}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Support */}
        <div className="space-y-4 text-right">
          <h4 className="text-white font-bold text-lg">الدعم</h4>
          <ul className="space-y-2">
            {['سياسة الإرجاع', 'الشحن والتوصيل', 'الأسئلة الشائعة', 'ضمان المنتجات', 'برنامج الولاء'].map((item) => (
              <li key={item}>
                <a href="#" className="text-[#8d90a2] hover:text-[#abd600] transition-colors duration-200 text-sm">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Brand + Newsletter */}
        <div className="space-y-6 max-w-sm text-right">
          <span className="text-2xl font-bold ft text-[#caf300]">BAVARIA SPORT</span>
          <p className="text-[#8d90a2] text-sm leading-relaxed">
            نحن نوفر لكل رياضي الأدوات التي يحتاجها لتحطيم أرقامه القياسية. من المبتدئين إلى المحترفين.
          </p>

          {/* Newsletter */}
          <div className="space-y-3">
            <p className="text-white font-semibold text-sm">اشترك في نشرتنا البريدية</p>
            <div className="flex flex-row-reverse gap-2">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 bg-[#1d2021] border border-[#434656] text-[#e1e3e4] text-sm px-4 py-2 rounded-lg focus:outline-none focus:border-[#abd600] text-right"
              />
              <button className="bg-[#abd600] text-black font-bold px-4 py-2 rounded-lg hover:bg-[#c3f400] active:scale-95 transition-all text-sm shrink-0">
                اشتراك
              </button>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 justify-end">
            {[].map((platform) => (
              <a
                key={platform}
                href="#"
                className="w-10 h-10 bg-[#1d2021] border border-[#434656] rounded-lg flex items-center justify-center hover:border-[#abd600] hover:text-[#abd600] text-[#8d90a2] transition-all duration-200"
              >
                <span className="material-symbols-outlined text-[18px]">{platform}</span>
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#434656] py-4 px-6 max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-2 text-[#8d90a2] text-xs">
        <p>© 2024 بافاريا سبورتس. جميع الحقوق محفوظة.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-[#abd600] transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-[#abd600] transition-colors">الشروط والأحكام</a>
        </div>
      </div>

    </footer>
  )
}

export default Footer
