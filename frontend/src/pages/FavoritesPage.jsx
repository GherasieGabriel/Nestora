import { Link } from "react-router-dom";

export default function FavoritesPage({ favorites, onToggleFavorite, onAddToCart, cartCount }) {
  return <div className="store-shell">
    <header className="store-header"><Link className="store-brand" to="/"><span className="brand-mark">N</span><span>Nestora</span></Link><Link className="cart-button" to="/favorites">Favorites ({favorites.length})</Link><Link className="cart-button" to="/cart">Cart ({cartCount})</Link></header>
    <main className="favorites-main"><Link className="back-link" to="/">← Continue shopping</Link><p className="eyebrow">YOUR SAVED PICKS</p><h1>Favorites</h1><p className="page-subtitle">Products you’ve saved for later.</p>
      {favorites.length ? <section className="favorites-grid">{favorites.map((product) => <article className="favorite-card" key={product.id}><Link to={`/products/${product.id}`} className="favorite-image"><img src={product.imageUrl || "/product-default.svg"} alt={product.name} onError={(event) => { event.currentTarget.src = "/product-default.svg"; }}/></Link><div className="favorite-copy"><Link className="product-title" to={`/products/${product.id}`}>{product.name}</Link><p>{product.description || "A considered pick for everyday living."}</p><strong>${Number(product.price).toFixed(2)}</strong><div className="favorite-actions"><button className="primary-btn" type="button" disabled={!product.stock || product.stock < 1} onClick={() => onAddToCart(product)}>Add to cart</button><button className="text-btn danger" type="button" onClick={() => onToggleFavorite(product)}>Remove</button></div></div></article>)}</section> : <section className="cart-empty"><p>Your favorites list is empty.</p><Link className="primary-btn" to="/">Explore products</Link></section>}
    </main>
  </div>;
}
