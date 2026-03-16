import { useState, useEffect, useCallback } from 'react';
import { CAT_API_URL } from './constants';
import CatCard from './CatCard';
import CatList from './CatList';

const fetchRandomCat = async () => {
  const res = await fetch(CAT_API_URL);
  if (!res.ok) throw new Error('Mushuk yuklanmadi');
  const data = await res.json();
  return data[0]; 
};

const CatApp = () => {
  const [cat, setCat] = useState(null);
  const [likedCats, setLikedCats] = useState([]);
  const [dislikedCats, setDislikedCats] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadCat = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchRandomCat();
      setCat({ id: data.id, url: data.url });
    } catch {
      setCat(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCat();
  }, [loadCat]);

  const isLiked = cat && likedCats.some((c) => c.id === cat.id);
  const isDisliked = cat && dislikedCats.some((c) => c.id === cat.id);

  const handleLike = (targetCat) => {
    if (!targetCat) return;
    const inLiked = likedCats.some((c) => c.id === targetCat.id);
    const inDisliked = dislikedCats.some((c) => c.id === targetCat.id);
    if (inLiked) {
      setLikedCats((prev) => prev.filter((c) => c.id !== targetCat.id));
      return;
    }
    if (inDisliked) return; // yoqtirilmaganni like qilish mumkin emas (bitta baho)
    setLikedCats((prev) => [...prev, targetCat]);
    setDislikedCats((prev) => prev.filter((c) => c.id !== targetCat.id));
  };

  const handleDislike = (targetCat) => {
    if (!targetCat) return;
    const inDisliked = dislikedCats.some((c) => c.id === targetCat.id);
    const inLiked = likedCats.some((c) => c.id === targetCat.id);
    if (inDisliked) {
      setDislikedCats((prev) => prev.filter((c) => c.id !== targetCat.id));
      return;
    }
    if (inLiked) return; // yoqtirilganni dislike qilish mumkin emas
    setDislikedCats((prev) => [...prev, targetCat]);
    setLikedCats((prev) => prev.filter((c) => c.id !== targetCat.id));
  };

  const clearLikes = () => {
    setLikedCats([]);
  };

  const clearDislikes = () => {
    setDislikedCats([]);
  };

  return (
    <section className="rounded-2xl bg-dark-card border border-dark-border overflow-hidden">
      <header className="p-4 border-b border-dark-border text-center">
        <h2 className="text-2xl font-semibold text-gray-100">CAT APP</h2>
      </header>

      <div className="p-6 space-y-6">
        <CatCard
          cat={cat}
          isLiked={isLiked}
          isDisliked={isDisliked}
          onLike={handleLike}
          onDislike={handleDislike}
          onNext={loadCat}
          loading={loading}
        />

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-400">
          <span>Liked: <strong className="text-accent">{likedCats.length}</strong></span>
          <span>Disliked: <strong className="text-red-400">{dislikedCats.length}</strong></span>
          <button
            type="button"
            onClick={clearLikes}
            className="px-3 py-1.5 rounded-lg border border-dark-border text-gray-400 hover:text-white hover:border-accent"
          >
            Clear Likes
          </button>
          <button
            type="button"
            onClick={clearDislikes}
            className="px-3 py-1.5 rounded-lg border border-dark-border text-gray-400 hover:text-white hover:border-red-500"
          >
            Clear Dislikes
          </button>
        </div>
      </div>

      <div className="border-t border-dark-border p-6 space-y-6">
        <CatList
          cats={likedCats}
          title="Liked Cats"
          emptyMessage="Yoqtirilgan mushuklar yo‘q"
        />
        <CatList
          cats={dislikedCats}
          title="Disliked Cats"
          emptyMessage="Yoqtirilmagan mushuklar yo‘q"
        />
      </div>
    </section>
  );
};

export default CatApp;
