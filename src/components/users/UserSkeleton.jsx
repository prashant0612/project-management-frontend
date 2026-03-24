export default function UserSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="animate-pulse">
        <div className="bg-gray-100 h-12"></div>
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="flex items-center px-6 py-4 border-b border-gray-200"
          >
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-48"></div>
            </div>
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-40"></div>
            </div>
            <div className="flex-1">
              <div className="h-6 bg-gray-200 rounded w-20"></div>
            </div>
            <div className="flex-1">
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="w-16">
              <div className="h-8 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
