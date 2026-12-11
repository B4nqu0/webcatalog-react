import Card from "./Card";
import EmptyState from "./EmptyState";

function CardList({ items, favorites, onToggleFavorite }) {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="cards">
      {items.map((item) => (
        <Card
          key={item.name}
          item={item}
          isFavorite={favorites.includes(item.name)}
          onToggleFavorite={() => onToggleFavorite(item.name)}
        />
      ))}
    </div>
  );
}

export default CardList;
