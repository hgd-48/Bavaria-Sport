const BikeCard = ({ src, name, description, price, isPremium }) => {
  return (
    <div className="bg-[#1e2021] border border-[#444932] group hover:border-[#caf300] hover:shadow-[0_0_20px_rgba(202,243,0,0.15)] transition-all duration-300 overflow-hidden ">

      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img
          src={src}
          alt={name}
          className="w-full  h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />

        {/* Premium badge */}
        {isPremium && (
          <span className="absolute top-3 right-3 bg-[#caf300] text-[#2a3400] text-[10px] font-bold px-3 py-1 uppercase tracking-widest flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">workspace_premium</span>
            الأغلى سعراً
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h4 className="text-xl font-bold text-white mb-2">{name}</h4>
        <p className="text-[#c5c9ac] text-sm mb-4 leading-relaxed">{description}</p>

        <div className="flex items-center justify-between">
          <span className="font-mono text-2xl text-[#caf300] font-bold">{price}</span>
          <button className="border border-[#8f9378] text-white text-sm font-semibold px-5 py-2 group-hover:bg-[#caf300] group-hover:text-[#2a3400] group-hover:border-[#caf300] transition-all duration-300 flex items-center gap-2">
            <span className="material-symbols-outlined text-base"></span>
           عرض التفاصيل
          </button>
        </div>
      </div>

    </div>
  )
}

export default BikeCard
