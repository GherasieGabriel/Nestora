import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../data/api";
import { mockCategories, mockProducts } from "../data/mockData";

export default function StorePage({ role, onSignOut, onAddToCart, cartCount, favorites = [], onToggleFavorite }) {
  const [products, setProducts] = useState(mockProducts);
  const [categories, setCategories] = useState(mockCategories);
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [live, setLive] = useState(false);

  useEffect(() => {
    Promise.all([apiRequest("/products"), apiRequest("/categories")])
      .then(([items, groups]) => {
        setProducts(items);
        setCategories(groups);
        setLive(true);
      })
      .catch(() => setLive(false));
  }, []);

  const visibleProducts = useMemo(
    () =>
      products.filter((product) => {
        const categoryId = product.category?.id ?? product.categoryId;
        const matchesCategory =
          category === "all" || String(categoryId) === category;
        const matchesQuery = `${product.name} ${product.description || ""}`
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesCategory && matchesQuery;
      }),
    [products, category, query],
  );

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
        <Link className="cart-button" to="/favorites">Favorites ({favorites.length})</Link>
        {role === "client" && <Link className="cart-button" to="/orders">My orders</Link>}
        <label className="store-search">
          <span aria-hidden="true">{String.fromCharCode(8981)}</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search for products"
          />
        </label>
        <div className="store-account">
          <span className="account-avatar">{role === "admin" ? "A" : "C"}</span>
          <span>
            {role === "admin"
              ? "Administrator"
              : role === "guest"
                ? "Guest"
                : "Customer"}
          </span>
          <button className="link-button" onClick={onSignOut}>
            Sign out
          </button>
        </div>
      </header>
      <nav className="store-nav">
        <div className="store-nav-inner">
          <span className="nav-caption">Shop by category</span>
          <button
            className={
              category === "all" ? "category-link selected" : "category-link"
            }
            onClick={() => setCategory("all")}
          >
            All products
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              className={
                category === String(item.id)
                  ? "category-link selected"
                  : "category-link"
              }
              onClick={() => setCategory(String(item.id))}
            >
              {item.name}
            </button>
          ))}
          {role === "admin" && (
            <>
              <Link className="manage-link" to="/manage/products">
                Manage products
              </Link>
              <Link className="manage-link" to="/manage/categories">
                Categories
              </Link>
            </>
          )}
        </div>
      </nav>
      <main className="store-main">
        <section className="store-hero">
          <div>
            <p className="eyebrow">EVERYDAY FINDS, DELIVERED</p>
            <h1>
              Find something
              <br />
              you&apos;ll love.
            </h1>
            <p>Shop trusted picks for home, work and everything in between.</p>
            <a href="#catalog" className="primary-btn">
              Explore products
            </a>
          </div>
        </section>
        <div className="catalog-heading" id="catalog">
          <div>
            <p className="eyebrow">THE NESTORA EDIT</p>
            <h2>
              {category === "all"
                ? "Popular right now"
                : categories.find((item) => String(item.id) === category)?.name}
            </h2>
          </div>
          <span className="catalog-count">
            {live ? "Store catalog" : "Preview catalog"}{" "}
            {String.fromCharCode(183)} {visibleProducts.length} items
          </span>
        </div>
        {visibleProducts.length ? (
          <section className="store-grid">
            {visibleProducts.map((product, index) => (
              <article className="store-product" key={product.id}>
                <Link
                  className={`product-visual visual-${index % 4}`}
                  to={`/products/${product.id}`}
                  aria-label={`View ${product.name}`}
                >
                  <img
                    className="product-image"
                    src={product.imageUrl || "/product-default.svg"}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.src = "/product-default.svg";
                    }}
                  />
                  <span className="visual-label">NESTORA SELECT</span>
                </Link>
                <button type="button" className={`favorite-button ${favorites.some((item) => String(item.id) === String(product.id)) ? "is-favorite" : ""}`} aria-label={`${favorites.some((item) => String(item.id) === String(product.id)) ? "Remove" : "Add"} ${product.name} ${favorites.some((item) => String(item.id) === String(product.id)) ? "from" : "to"} favorites`} aria-pressed={favorites.some((item) => String(item.id) === String(product.id))} onClick={() => onToggleFavorite(product)}>{favorites.some((item) => String(item.id) === String(product.id)) ? "♥" : "♡"}</button>
                <div className="store-product-info">
                  <span className="product-category">
                    {categories.find(
                      (item) =>
                        item.id ===
                        (product.category?.id ?? product.categoryId),
                    )?.name || "Featured"}
                  </span>
                  <Link
                    className="product-title"
                    to={`/products/${product.id}`}
                  >
                    {product.name}
                  </Link>
                  <p className="product-description">
                    {product.description ||
                      "A considered pick for everyday living."}
                  </p>
                  <div className="store-product-bottom">
                    <strong>${Number(product.price).toFixed(2)}</strong>
                    <Link
                      className="details-button"
                      to={`/products/${product.id}`}
                    >
                      View details <span>&rarr;</span>
                    </Link>
                    <button
                      type="button"
                      className="cart-button"
                      aria-label={`Add ${product.name} to cart`}
                      onClick={() => onAddToCart(product)}
                    >
                      <span aria-hidden="true">&#128722;</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="store-empty">
            No products found. Try another search or category.
          </div>
        )}
        <footer className="store-footer">
          <span>&copy; 2026 Nestora</span>
          <span>Thoughtful finds for everyday life</span>
          <span className="data-mode">
            {live ? "Connected to store" : "Showing sample products"}
          </span>
        </footer>
      </main>
    </div>
  );
}
