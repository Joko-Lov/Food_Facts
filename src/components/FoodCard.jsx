function FoodCard({ product }) {
  const name = product?.product_name || "No Name";
  const brand = product?.brands || "Unknown Brand";
  const image = product?.image_front_url || "https://via.placeholder.com/150";

  const nutriments = product?.nutriments || {};

  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>{brand}</p>

      <ul>
        <li>Calories: {nutriments["energy-kcal"] ?? "N/A"}</li>
        <li>Protein: {nutriments.proteins ?? "N/A"} g</li>
        <li>Fat: {nutriments.fat ?? "N/A"} g</li>
      </ul>
    </div>
  );
}

export default FoodCard;
