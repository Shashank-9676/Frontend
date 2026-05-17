import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Link } from "react-router";
import Header from "./Header";
import { Film, HeartOff, Edit3, X, Save, Search } from "lucide-react";
import { ProgressBar } from 'react-loader-spinner';
import { toast } from "react-hot-toast";

export default function Favourites() {
  const [favourites, setFavourites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editDescription, setEditDescription] = useState("");
  const token = Cookies.get("jwt_token");

  const fetchFavourites = async () => {
    try {
      setLoading(true);
      const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
      const res = await fetch(`${API_URL}/favourites`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch favourites");
      }

      const data = await res.json();
      setFavourites(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavourites();
  }, [token]);

  const handleRemove = async (id) => {
    try {
      const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
      const res = await fetch(`${API_URL}/favourites/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Failed to remove favourite");
      setFavourites(favourites.filter((fav) => fav._id !== id));
      toast.success("Removed from Favourites!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleUpdate = async (id) => {
    try {
      const API_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000';
      const res = await fetch(`${API_URL}/favourites/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ description: editDescription }),
      });
      if (!res.ok) throw new Error("Failed to update description");
      
      const updatedFav = await res.json();
      setFavourites(
        favourites.map((fav) =>
          fav._id === id ? { ...fav, description: editDescription } : fav
        )
      );
      setEditingId(null);
      toast.success("Note updated!");
    } catch (err) {
      toast.error(err.message);
    }
  };

  const startEditing = (fav) => {
    setEditingId(fav._id);
    setEditDescription(fav.description || "");
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="flex items-center bg-gray-900 justify-center min-h-[90vh]">
          <ProgressBar visible={true} height="200" width="200" color="#e11d48" ariaLabel="progress-bar-loading" wrapperStyle={{}} wrapperClass=""/>        
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen w-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Your <span className="bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">Favourites</span>
          </h1>
          <p className="text-gray-400 text-lg">
            A collection of movies you love
          </p>
        </div>

        {error && (
          <div className="max-w-md mx-auto mb-8 p-4 bg-red-900/20 border border-red-600/50 rounded-xl text-red-300 text-center">
            {error}
          </div>
        )}

        {favourites.length === 0 && !error ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-32 h-32 bg-gradient-to-br from-gray-800 to-gray-900 rounded-full flex items-center justify-center border-4 border-gray-700 mb-6">
              <Film className="w-16 h-16 text-pink-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">No favourites yet</h3>
            <p className="text-gray-400 max-w-md mb-6">
              Explore movies and save the ones you like to build your collection.
            </p>
            <Link
              to="/"
              className="px-6 py-3 bg-gradient-to-r from-pink-600 to-red-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-pink-600/50 transition-all flex items-center gap-2"
            >
              <Search className="w-5 h-5" />
              Discover Movies
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {favourites.map((fav) => (
              <div key={fav._id} className="bg-gray-900/60 backdrop-blur-xl rounded-2xl border border-gray-800 overflow-hidden hover:border-pink-900/50 transition-all group">
                <div className="flex h-48 relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent z-10 md:hidden"></div>
                  <Link to={`/movies/${fav.imdbID}`} className="w-32 flex-shrink-0 relative z-20">
                    <img 
                      src={fav.poster !== "N/A" ? fav.poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
                      alt={fav.title}
                      className="w-full h-full object-cover"
                    />
                  </Link>
                  <div className="flex-1 p-4 relative z-20 overflow-hidden flex flex-col">
                    <Link to={`/movies/${fav.imdbID}`} className="hover:underline">
                      <h3 className="text-xl font-bold text-white mb-1 line-clamp-2">{fav.title}</h3>
                    </Link>
                    <p className="text-xs text-gray-500 mb-3 flex-1">
                      Added on {new Date(fav.createdAt).toLocaleDateString()}
                    </p>
                    <button
                      onClick={() => handleRemove(fav._id)}
                      className="self-end px-3 py-1.5 bg-gray-800 hover:bg-red-900/30 text-gray-400 hover:text-red-400 text-sm rounded-lg transition-colors border border-gray-700 hover:border-red-900/50 flex items-center gap-2"
                    >
                      <HeartOff className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                </div>
                
                {/* Description Section */}
                <div className="p-4 bg-gray-800/30 border-t border-gray-800">
                  {editingId === fav._id ? (
                    <div className="space-y-3">
                      <textarea
                        className="w-full bg-gray-900/80 border border-gray-700 rounded-xl p-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-pink-600"
                        rows="3"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        placeholder="Why do you like this movie?"
                      ></textarea>
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => setEditingId(null)}
                          className="p-2 text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleUpdate(fav._id)}
                          className="p-2 text-white bg-gradient-to-r from-pink-600 to-red-600 rounded-lg shadow-lg hover:shadow-pink-600/30 transition-all"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-sm font-semibold text-gray-400">Your Note</h4>
                        <button
                          onClick={() => startEditing(fav)}
                          className="text-gray-500 hover:text-pink-400 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-gray-300 italic line-clamp-3">
                        {fav.description ? `"${fav.description}"` : "No note added."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
