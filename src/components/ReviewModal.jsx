import { Star, X } from "lucide-react";

export default function ReviewModal({
  isOpen,
  onClose,
  onSubmit,
  rating,
  setRating,
  hover,
  setHover,
  comment,
  setComment,
  errorPop,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-gray-950/80 z-50 p-4">
      <div className="bg-gray-900 rounded-2xl w-full max-w-md shadow-2xl border border-gray-800 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="p-6">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-400" />
            Write Your Review
          </h3>

          <div className="mb-6">
            <label className="block text-gray-300 font-medium mb-3">
              Your Rating
            </label>
            <div className="flex gap-2">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={36}
                  onClick={() => setRating(i + 1)}
                  onMouseEnter={() => setHover(i + 1)}
                  onMouseLeave={() => setHover(0)}
                  className={`cursor-pointer transition-all ${
                    (hover || rating) > i
                      ? "fill-amber-400 text-amber-400 scale-110"
                      : "text-gray-600 hover:text-gray-500"
                  }`}
                />
              ))}
            </div>
            {rating > 0 && (
              <p className="text-amber-400 mt-2 text-sm font-semibold">
                {rating} {rating === 1 ? "star" : "stars"} selected
              </p>
            )}
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 font-medium mb-3">
              Your Review
            </label>
            <textarea
              className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent transition-all resize-none"
              rows="4"
              placeholder="Share your thoughts about this movie..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            ></textarea>
          </div>

          {errorPop && (
            <div className="mb-4 p-3 bg-red-900/20 border border-red-600/50 rounded-lg text-red-300 text-sm">
              {errorPop}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded-xl transition-colors border border-gray-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={onSubmit}
              className="flex-1 px-4 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-red-600/50 transform hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Post Review
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
