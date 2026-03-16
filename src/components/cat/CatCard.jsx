const CatCard = ({ cat, isLiked, isDisliked, onLike, onDislike, onNext, loading }) => {
  if (loading) {
    return (
      <div className="aspect-video max-w-2xl mx-auto rounded-2xl bg-dark-border flex items-center justify-center">
        <p className="text-gray-400">Mushuk yuklanmoqda...</p>
      </div>
    );
  }

  if (!cat) return null;

  return (
    <div className="space-y-4">
      <div className="relative aspect-video max-w-2xl mx-auto rounded-2xl overflow-hidden border border-dark-border bg-dark-card">
        <img
          src={cat.url}
          alt="Mushuk"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => onLike(cat)}
          disabled={isDisliked}
          className={`px-6 py-3 rounded-xl font-medium transition-colors ${
            isLiked
              ? 'bg-accent text-white ring-2 ring-accent'
              : isDisliked
                ? 'opacity-50 cursor-not-allowed border border-dark-border text-gray-500'
                : 'bg-dark-card border border-dark-border text-gray-300 hover:border-accent hover:text-accent'
          }`}
        >
          👍 Like
        </button>
        <button
          type="button"
          onClick={() => onDislike(cat)}
          disabled={isLiked}
          className={`px-6 py-3 rounded-xl font-medium transition-colors ${
            isDisliked
              ? 'bg-red-500/20 text-red-400 ring-2 ring-red-500'
              : isLiked
                ? 'opacity-50 cursor-not-allowed border border-dark-border text-gray-500'
                : 'bg-dark-card border border-dark-border text-gray-300 hover:border-red-500/50 hover:text-red-400'
          }`}
        >
          👎 Dislike
        </button>
        <button
          type="button"
          onClick={onNext}
          className="px-6 py-3 rounded-xl font-medium bg-dark-card border border-dark-border text-gray-300 hover:border-gray-500"
        >
          ⏭ Next Cat
        </button>
      </div>
    </div>
  );
};

export default CatCard;
