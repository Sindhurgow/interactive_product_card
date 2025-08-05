export const toggleFavorite = (id: number) => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  const updated = favorites.includes(id)
    ? favorites.filter((fid: number) => fid !== id)
    : [...favorites, id];
  localStorage.setItem('favorites', JSON.stringify(updated));
};

export const isFavorite = (id: number): boolean => {
  const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
  return favorites.includes(id);
};
