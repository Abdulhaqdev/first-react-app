const CatList = ({ cats, title, emptyMessage = 'Hozircha yo‘q' }) => {
  return (
    <section className="rounded-2xl bg-dark-card border border-dark-border overflow-hidden">
      <h3 className="p-4 border-b border-dark-border text-lg font-medium text-gray-200">
        {title}
      </h3>
      <div className="p-4">
        {!cats.length ? (
          <p className="text-gray-500 text-sm">{emptyMessage}</p>
        ) : (
          <div className="flex flex-wrap gap-3">
            {cats.map((cat) => (
              <div
                key={cat.id}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden border border-dark-border flex-shrink-0"
              >
                <img
                  src={cat.url}
                  alt="Mushuk"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default CatList;
