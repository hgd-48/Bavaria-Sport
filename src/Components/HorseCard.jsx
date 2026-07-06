const HorseCard = ({ src, h1, alt, price, isNew }) => {
  return (
    <div className="w-full bg-[#1e2021] border border-[#444932] p-1 group transition-all duration-300 hover:shadow-[0_0_15px_rgba(202,243,0,0.3)] hover:border-[#caf300]">

      {/* Image */}
      <div className="relative overflow-hidden aspect-[5/5] bg-[#333536]">
        <img
          src={src}
          alt={h1}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {isNew && (
          <span className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-[#b0d500] px-3 py-1 text-xs font-semibold border border-[#caf300]/30">
            جديد
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex justify-between items-start gap-4">
          <h4 className="text-2xl font-semibold text-white">{h1}</h4>
          <span className="font-mono text-[#caf300] text-xl whitespace-nowrap">{price}</span>
        </div>
        <p className="text-[#c5c9ac] text-[16px] font-bold mt-1 mb-5">{alt}</p>
        <button className="w-full mt-4 py-3 border border-[#8f9378] text-white font-semibold group-hover:bg-[#caf300] group-hover:text-[#2a3400] group-hover:border-[#caf300] transition-all duration-300">
          إضافة للسلة
        </button>
      </div>

    </div>
  )
}

export default HorseCard
