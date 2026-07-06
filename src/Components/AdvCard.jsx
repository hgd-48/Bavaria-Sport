const AdvCard = ({ src, title, price, badge }) => {
  return (
    <div className="bg-[#1e2021] border border-[#444932] p-4 hover:border-[#caf300] transition-colors duration-300 group">

      {/* Image */}
      <div className="h-44 bg-[#121415] mb-4 flex items-center justify-center overflow-hidden relative">
        <img
          src={src}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-all duration-300" />
      </div>

      {/* Info */}
      <h5 className="text-2xl font-semibold text-white">{title}</h5>
      <div className="flex justify-between items-center mt-5">
        <span className="text-[#b0d500] font-bold text-xl font-bold">{price}</span>
        <span className="text-[12px] text-[#c5c9ac] uppercase tracking-tight">{badge}</span>
      </div>

      <button className="w-full rounded mt-4 py-3 border border-[#8f9378] text-white font-semibold group-hover:bg-[#caf300] group-hover:text-[#2a3400] group-hover:border-[#caf300] transition-all duration-300">
          إضافة للسلة
        </button>

    </div>
  )
}

export default AdvCard
