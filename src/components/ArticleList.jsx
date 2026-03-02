import React from 'react';

const articles = [
  {
    id: 1,
    thumb: 'https://placehold.co/64x64/1a1a1a/22c55e?text=1',
    title: "New Microsoft gaming chief has 'no tolerance for bad AI'",
    author: 'KYLE ORLAND',
    time: '10:45 PM',
    comments: 37,
  },
  {
    id: 2,
    thumb: 'https://placehold.co/64x64/1a1a1a/22c55e?text=2',
    title: "The 2026 Mazda CX-5, driven by AI, remains the driver's car",
    author: 'JONATHAN M. GITLIN',
    time: '9:30 PM',
    comments: 24,
  },
  {
    id: 3,
    thumb: 'https://placehold.co/64x64/1a1a1a/22c55e?text=3',
    title: "AIs can generate near-verbatim copies of copyrighted content",
    author: 'BENJAMIN WEISS',
    time: '8:15 PM',
    comments: 52,
  },
  {
    id: 4,
    thumb: 'https://placehold.co/64x64/1a1a1a/22c55e?text=4',
    title: "Review: Knight of the Seven Kingdoms brings Dunk and Egg to life",
    author: 'SAM MACHKOVECH',
    time: '7:00 PM',
    comments: 18,
  },
];

const ArticleList = () => {
  return (
    <div className="flex flex-col divide-y divide-dark-border">
      {articles.map((item) => (
        <article key={item.id} className="flex gap-4 py-5 first:pt-0">
          <img
            src={item.thumb}
            alt=""
            className="h-14 w-14 shrink-0 rounded-full border-2 border-accent object-cover"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-semibold leading-snug text-white hover:text-accent hover:underline">
              <a href="#">{item.title}</a>
            </h3>
            <p className="mt-1 text-xs text-gray-500">
              {item.author} - {item.time}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-gray-500">
            <svg className="h-4 w-4 text-accent" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
            </svg>
            <span className="text-xs">{item.comments}</span>
          </div>
        </article>
      ))}
    </div>
  );
};

export default ArticleList;
