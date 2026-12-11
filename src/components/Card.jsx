import FavoriteButton from "./FavoriteButton";

function Card({ item, isFavorite, onToggleFavorite }) {
  return (
    <article>
      <h2>{item.name}</h2>

      <dl>
        <dt>Сімейство:</dt>
        <dd>{item.family}</dd>

        <dt>Менеджер пакетів:</dt>
        <dd>{item.package_manager}</dd>

        <dt>Рік випуску:</dt>
        <dd>{item.release_year}</dd>

        <dt>Середовище робочого столу:</dt>
        <dd>{item.desktop}</dd>

        <dt>Стабільність:</dt>
        <dd>{item.stability}</dd>
      </dl>

      <FavoriteButton
        isFavorite={isFavorite}
        onToggle={onToggleFavorite}
      />
    </article>
  );
}

export default Card;
