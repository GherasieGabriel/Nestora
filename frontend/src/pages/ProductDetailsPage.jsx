import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { apiRequest } from "../data/api";
import { mockProducts } from "../data/mockData";

export default function ProductDetailsPage({ onAddToCart, cartCount, favorites = [], onToggleFavorite }) {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    apiRequest(`/products/${productId}`)
      .then((result) => {
        if (!cancelled) setProduct(result);
      })
      .catch(() => {
        const sampleProduct = mockProducts.find(
          (item) => String(item.id) === productId,
        );
        if (!cancelled) {
          if (sampleProduct) setProduct(sampleProduct);
          else setError("We couldn’t find that product.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [productId]);

  return (
    <div className="store-shell">
      <header className="store-header">
        <Link className="store-brand" to="/">
          <span className="brand-mark">N</span>
          <span>Nestora</span>
        </Link>
        <Link className="cart-button" to="/cart">
          Cart ({cartCount})
        </Link>
        <Link className="cart-button" to="/orders">My orders</Link>
      </header>

      <main className="product-page-main">
        <Link className="back-link" to="/">
          &larr; Back to store
        </Link>

        {loading ? (
          <p className="product-page-message">Loading product…</p>
        ) : error ? (
          <p className="product-page-message">{error}</p>
        ) : (
          <>
            <section className="product-page-layout">
              <div className="product-page-image-wrap">
                <img
                  className="product-page-image"
                  src={product.imageUrl || "/product-default.svg"}
                  alt={product.name}
                  onError={(event) => {
                    event.currentTarget.src = "/product-default.svg";
                  }}
                />
              </div>

              <div className="product-page-summary">
                <p className="eyebrow">
                  {product.category?.name || "NESTORA SELECT"}
                </p>
                <h1>{product.name}</h1>
                <strong className="product-page-price">
                  ${Number(product.price).toFixed(2)}
                </strong>
                <p className="product-page-stock">
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Currently out of stock"}
                </p>
                <button type="button" className={`secondary-btn ${favorites.some((item) => String(item.id) === String(product.id)) ? "is-favorite" : ""}`} aria-pressed={favorites.some((item) => String(item.id) === String(product.id))} onClick={() => onToggleFavorite(product)}>{favorites.some((item) => String(item.id) === String(product.id)) ? "♥ Saved to favorites" : "♡ Add to favorites"}</button>
                <button
                  type="button"
                  className="primary-btn"
                  disabled={!product.stock || product.stock < 1}
                  onClick={() => onAddToCart(product)}
                >
                  Add to cart
                </button>
              </div>
            </section>

            <section className="product-page-information">
              <h2>Description</h2>
              <p>
                {product.description || "No description is available yet."}
              </p>

              {product.specifications && (
                <>
                  <h2>Specifications</h2>
                  <p className="product-specifications">
                    {product.specifications}
                  </p>
                </>
              )}

              <dl className="product-page-meta">
                <dt>Supplier</dt>
                <dd>{product.supplier || "Nestora marketplace"}</dd>
                <dt>Delivery</dt>
                <dd>{product.deliveryMethod || "Standard delivery"}</dd>
              </dl>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
