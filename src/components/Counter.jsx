function Counter({ visibleCount, totalCount }) {
  return (
    <p aria-live="polite">
      Знайдено записів: {visibleCount} з {totalCount}
    </p>
  );
}

export default Counter;
