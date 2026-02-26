const MovieCard = ({ movie, onClick }) => {
  const title = movie.Title;
  const year = movie.Year;
  const posterUrl = movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'450\' viewBox=\'0 0 300 450\'%3E%3Crect width=\'300\' height=\'450\' fill=\'%23f3f4f6\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'system-ui\' font-size=\'14\' fill=\'%239ca3af\'%3ENo poster%3C/text%3E%3C/svg%3E';

  return (
    <div
      onClick={onClick}
      className="cursor-pointer group w-full"
    >
      <div className="aspect-[2/3] w-full overflow-hidden bg-gray-100 rounded-sm">
        <img
          src={posterUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:opacity-90 transition"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'300\' height=\'450\' viewBox=\'0 0 300 450\'%3E%3Crect width=\'300\' height=\'450\' fill=\'%23f3f4f6\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' font-family=\'system-ui\' font-size=\'14\' fill=\'%239ca3af\'%3ENo poster%3C/text%3E%3C/svg%3E';
          }}
        />
      </div>
      <div className="mt-2">
        <h3 className="text-sm font-medium text-gray-700 line-clamp-1">{title}</h3>
        <p className="text-xs text-gray-400">{year}</p>
      </div>
    </div>
  );
};

export default MovieCard;