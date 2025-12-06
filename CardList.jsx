import OlxCard from "./olxCard";
import products from "../data/products";

function CardList() {
  return (
    <div className="card-list">
      {products.map((product, index) => (
        <OlxCard
          key={index}
          title={product.title}
          price={product.price}
          image={product.image}
          location={product.location}
          featured={product.featured}
        />
      ))}
    </div>
  );
}

export default CardList;