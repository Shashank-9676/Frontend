import { Heart, X } from "lucide-react";

export default function FavouriteModal({
  isOpen,
  onClose,
  onSubmit,
  description,
  setDescription,
  error,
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
            <Heart className="w-6 h-6 text-pink-400" />
            Add to Favourites
          </h3>

          <div className="mb-6">
            <label className="block text-gray-300 font-medium mb-3">
              Why do you love this movie? (Optional)
            </label>
            <textarea
              className="w-full bg-gray-800 border border-gray-700 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent transition-all resize-none"
              rows="4"
              placeholder="Share your personal note or description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-900/20 border border-red-600/50 rounded-lg text-red-300 text-sm">
              {error}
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
              className="flex-1 px-4 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-pink-600/50 transform hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Save Favourite
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
