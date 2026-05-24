const CropCard = ({ crop }) => {
  return (
    <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-xl border border-gray-100 p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-60"></div>

      {/* Content */}
      <div className="relative z-10">
        <h2 className="text-3xl font-extrabold text-green-700 mb-5">
          {crop.cropName}
        </h2>

        <div className="space-y-4 text-gray-700">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-500">
              Quantity
            </span>

            <span className="font-bold text-lg">
              {crop.quantity}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-500">
              Price
            </span>

            <span className="font-bold text-lg text-green-700">
              ₹{crop.price}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-500">
              Location
            </span>

            <span className="font-bold text-lg">
              {crop.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropCard;