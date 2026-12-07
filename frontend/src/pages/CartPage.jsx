import { Link } from "react-router-dom";

export default function CartPage({ cartItems, onQuantityChange, onRemoveItem }) {
  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const estimatedTotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0,
  );

  return (
    <div className="store-shell">
      <header className="store-header">
        <Link className="store-brand" to="/">
          <span className="brand-mark">N</span>
          <span>Nestora</span>
        </Link>
        <span className="cart-button">Cart ({itemCount})</span>
      </header>

      <main className="cart-page-main">
        <Link className="back-link" to="/">
          &larr; Continue shopping
        </Link>
        <h1>Your cart</h1>

        {cartItems.length === 0 ? (
          <section className="cart-empty">
            <p>Your cart is empty.</p>
            <Link className="primary-btn" to="/">
              Browse products
            </Link>
          </section>
        ) : (
          <div className="cart-page-layout">
            <section className="cart-items" aria-label="Cart items">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img
                    src={item.imageUrl || "/product-default.svg"}
                    alt={item.name}
                    onError={(event) => {
                      event.currentTarget.src = "/product-default.svg";
                    }}
                  />
                  <div className="cart-item-details">
                    <h2>{item.name}</h2>
                    <p>${Number(item.price).toFixed(2)} each</p>
                    <button
                      type="button"
                      className="text-btn danger"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                  <label className="cart-quantity">
                    <span>Quantity</span>
                    <input
                      type="number"
                      min="1"
                      max={item.stock ?? undefined}
                      value={item.quantity}
                      onChange={(event) =>
                        onQuantityChange(item.id, event.target.value)
                      }
                    />
                  </label>
                  <strong className="cart-line-total">
                    ${(Number(item.price) * item.quantity).toFixed(2)}
                  </strong>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Order summary</h2>
              <p>
                <span>Items ({itemCount})</span>
                <strong>${estimatedTotal.toFixed(2)}</strong>
              </p>
              <p className="cart-estimate-note">
                Final prices and stock are checked when you place the order.
              </p>
              <Link className="primary-btn" to="/checkout">
                Continue to checkout
              </Link>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
