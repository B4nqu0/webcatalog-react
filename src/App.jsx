import { useState } from "react";
import Header from "./components/Header";
import Panel from "./components/Panel";
import Counter from "./components/Counter";
import CardList from "./components/CardList";
import devices from "./data/devices.json";
import {
  getCategories,
  applyFilters
} from "./lib/catalog";
import { safeParse } from "./lib/safe";

function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sortDir, setSortDir] = useState("asc");
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("webcatalog-favorites");
    if (savedFavorites === null) {
      return [];
    }
    return safeParse(savedFavorites, []);
  });

  const categories = getCategories(devices);
  const visibleDevices = applyFilters(devices, {
    family: category,
    query: query,
    sort: "name",
    direction: sortDir
  });
  
  function handleToggleFavorite(name) {
    let updatedFavorites;
    if (favorites.includes(name)) {
      updatedFavorites = favorites.filter(item => item !== name);
    } else {
      updatedFavorites = [...favorites, name];
    }
    setFavorites(updatedFavorites);
    localStorage.setItem(
      "webcatalog-favorites",
       JSON.stringify(updatedFavorites)
    );
  }

    return (
    <div>
      <Header />

      <main>
        <Panel
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          sortDir={sortDir}
          setSortDir={setSortDir}
          categories={categories}
        />

        <Counter
          visibleCount={visibleDevices.length}
          totalCount={devices.length}
        />

        <CardList
          items={visibleDevices}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>
    </div>
  );
}

export default App;
