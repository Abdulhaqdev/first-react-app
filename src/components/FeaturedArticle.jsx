import React from 'react';

const FeaturedArticle = () => {
  return (
    <article className="overflow-hidden rounded-lg bg-dark-card">
      <div className="relative">
        <img
          src="https://cdn.arstechnica.net/wp-content/uploads/2026/02/radio-controlled-vintage-cars-1536x864.jpg"
          alt="Featured: The first cars bold enough to drive themselves"
          className="h-72 w-full object-cover"
          onError={(e) => {
            e.target.src = '';
          }}
        />
        <span className="absolute right-3 top-3 rounded bg-accent px-2 py-1 text-xs font-semibold text-white">
          ★ FEATURED
        </span>
      </div>
      <div className="p-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-accent">
          LET GO OF THE WHEEL
        </p>
        <h2 className="mt-2 text-2xl font-bold leading-tight text-white md:text-3xl">
          The first cars bold enough to drive themselves
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-gray-400">
          Autonomous vehicles are no longer science fiction. From highway assist to full self-driving,
          the first production cars are here—and they're changing how we think about the road.
        </p>
        <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
          <span>LARRY PRINTZ - 5:00 PM</span>
          <span className="flex items-center gap-1 text-accent">
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
            </svg>
            35
          </span>
        </div>
      </div>
    </article>
  );
};

export default FeaturedArticle;
