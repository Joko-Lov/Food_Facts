import FoodCard from "./FoodCard";

function FoodList({ products }) {
  return (
    <div className="grid">
      {products.map((product, index) => (
        <FoodCard key={product.id || index} product={product} />
      ))}
    </div>
  );
}

export default FoodList;
