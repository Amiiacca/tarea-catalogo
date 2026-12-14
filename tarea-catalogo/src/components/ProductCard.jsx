function ProductCard({ name, price, inStock }) {
  return (
    <article className={inStock ? "product-card" : "product-card product-card-out"}>
      <h2 className="product-name">{name}</h2>
      <p className="product-price">C$ {price}</p>
      {!inStock && <p className="product-label">Agotado</p>}
    </article>
  );
}

export default ProductCard;
