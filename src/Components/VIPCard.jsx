const VIPCard = ({ src, title, description, price, badge, badgeType }) => {

  const badgeColors = {
    gold: 'bg-[#FFD700] text-[#1a1c1e]',
    platinum: 'bg-[#E5E4E2] text-[#1a1c1e]',
  }

  const priceColors = {
    gold: 'text-[#FFD700]',
    platinum: 'text-[#E5E4E2]',
  }

  return (
    <div className="relative overflow-hidden bg-[#1a1c1d] border border-[#444932] p-1 flex flex-col gap-4 group hover:border-[#FFD700]/50 hover:shadow-[0_0_20px_rgba(255,215,0,0.1)] transition-all duration-300">

      {/* Shimmer effect */}
      <div className="absolute inset-0 pointer-events-none z-10 shimmer-vip" />

      {/* Image */}
      <div className="relative aspect-square bg-[#1e2021] overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{ backgroundImage: `url(${src})` }}
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300" />
        {/* Badge */}
        <span className={`absolute top-3 right-3 px-3 py-1 font-bold text-xs uppercase tracking-wider ${badgeColors[badgeType] || badgeColors.gold}`}>
          {badge}
        </span>
      </div>

      {/* Content */}
      <div className="p-3">
        <h4 className="text-xl font-semibold text-white mb-1">{title}</h4>
        <p className="text-[#c5c9ac] text-sm mb-4">{description}</p>
        <div className="flex justify-between items-center border-t border-[#444932] pt-4">
          <span className={`font-bold text-2xl font-mono ${priceColors[badgeType] || priceColors.gold}`}>
            {price}
          </span>
          <button className="bg-[#caf300] text-[#2a3400] px-5 py-2 font-bold text-sm active:scale-95 hover:bg-[#b0d500] transition-all duration-300">
            اطلب الآن
          </button>
        </div>
      </div>

    </div>
  )
}

export default VIPCard
