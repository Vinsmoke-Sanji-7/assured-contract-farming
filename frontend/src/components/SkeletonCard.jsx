const SkeletonCard = () => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-lg animate-pulse">
      <div className="h-6 bg-gray-300 rounded w-1/2 mb-4"></div>

      <div className="space-y-3">
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="h-4 bg-gray-200 rounded"></div>
      </div>

      <div className="mt-6 h-10 bg-gray-300 rounded"></div>
    </div>
  );
};

export default SkeletonCard;