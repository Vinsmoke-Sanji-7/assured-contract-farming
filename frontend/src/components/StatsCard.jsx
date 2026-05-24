const StatsCard = ({
  title,
  value,
  color,
  icon,
}) => {
  return (
    <div
      className={`
        ${color}
        relative
        overflow-hidden
        text-white
        p-7
        rounded-3xl
        shadow-2xl
        hover:shadow-3xl
        hover:-translate-y-2
        transition-all
        duration-300
        flex
        items-center
        justify-between
        backdrop-blur-lg
      `}
    >
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

      {/* Left Content */}
      <div className="relative z-10">
        <h2 className="text-lg font-semibold opacity-90 tracking-wide">
          {title}
        </h2>

        <p className="text-5xl font-extrabold mt-3">
          {value}
        </p>
      </div>

      {/* Icon */}
      <div className="relative z-10 text-6xl opacity-80">
        {icon}
      </div>
    </div>
  );
};

export default StatsCard;