const ProductCard = ({ product, buttonBg = "bg-accent" }) => {
  return (
    <article className="overflow-hidden rounded-2xl bg-dark-card shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 " style={product.isNew ? { border: '2px solid #22c55e' } : {}}>
      <div className="relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-56 w-full object-cover"
        />
        {product.discount > 0 && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{product.discount}%
          </span>
        )}
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-accent text-dark-bg text-xs font-bold px-2 py-1 rounded-full">
            NEW
          </span>
        )}
        <div className="h-1 w-full bg-accent" />
      </div>
      
      <div className="p-5">
        <span className="text-xs text-accent font-medium uppercase tracking-wider">
          {product.category}
        </span>
        
        <h3 className="mt-2 font-semibold text-lg leading-snug text-white hover:text-accent transition-colors">
          <a href="#">{product.title}</a>
        </h3>
        
        <p className="mt-2 text-sm text-gray-400 line-clamp-2">
          {product.description}
        </p>
        


        <div className="mt-4 flex items-center gap-3">
          <span className="text-2xl font-bold text-white">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-500 line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        

        <div className="mt-5 flex gap-2">
          <button 
            className={`flex-1 py-3 px-4 ${buttonBg} text-dark-bg font-semibold rounded-xl hover:opacity-80 transition-colors duration-200 flex items-center justify-center gap-2`}
            disabled={!product.inStock}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Add to Cart
          </button>
          <button className="p-3 border border-gray-600 rounded-xl hover:border-accent hover:text-accent text-gray-400 transition-colors duration-200">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
