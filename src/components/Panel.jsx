function Panel({
  query,
  setQuery,
  category,
  setCategory,
  sortDir,
  setSortDir,
  categories
}) {
  return (
    <section className="toolbar">
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Пошук дистрибутива" aria-label="Пошук дистрибутива"/>

      <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Фільтр за сімейством" >
        <option value="">Усі сімейства</option>

        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <select value={sortDir} onChange={(event) => setSortDir(event.target.value)} aria-label="Напрямок сортування" >
        <option value="asc">За зростанням</option>
        <option value="desc">За спаданням</option>
      </select>
    </section>
  );
}

export default Panel;
