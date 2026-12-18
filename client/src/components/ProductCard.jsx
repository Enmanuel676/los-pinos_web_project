export default function ProductCard({ product, onSelect }) {
    return (
        <article className="product-card">
            <img src={product.image} alt={product.alt} className="product-img" loading="lazy" />
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button type="button" className="btn btn-outline-primary btn-sm info-btn" onClick={() => onSelect(product)}>
                    <i className="bx bx-info-circle" /> Ver Ingredientes
                </button>
            </div>
        </article>
    );
}
