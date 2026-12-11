function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      type="button"
      aria-pressed={isFavorite}
      onClick={onToggle}
    >
      {isFavorite ? "Видалити з обраного" : "Додати в обране"}
    </button>
  );
}

export default FavoriteButton;
