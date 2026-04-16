import { useState } from "react";
import SearchBar from "./components/SearchBar";
import FoodList from "./components/FoodList";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    setSearched(true);

    try {
      const encodedQuery = encodeURIComponent(query);

      const res = await fetch(
        `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodedQuery}&search_simple=1&action=process&json=1`
      );

      const data = await res.json();

      const validProducts = data.products.filter(
        (p) => p.product_name && p.product_name.trim() !== ""
      );

      setProducts(validProducts);
    } catch (error) {
      console.error(error);
      setProducts([]);
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <h1>Food Nutrition Finder</h1>

      <SearchBar onSearch={handleSearch} />

      {!searched && <p>Start searching for food...</p>}
      {loading && <p>Loading...</p>}
      {!loading && searched && products.length === 0 && (
        <p>No results found</p>
      )}
      {!loading && products.length > 0 && (
        <FoodList products={products} />
      )}
    </div>
  );
}

export default App;
