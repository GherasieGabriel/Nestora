import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest, jsonBody } from "../data/api";
import { mockCategories, mockProducts } from "../data/mockData";

const emptyProduct = {
  name: "",
  description: "",
  specifications: "",
  price: "",
  stock: "",
  supplier: "",
  deliveryMethod: "",
  imageUrl: "",
  categoryId: "",
};

export default function ProductsPage() {
  const [products, setProducts] = useState(mockProducts);
  const [categories, setCategories] = useState(mockCategories);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");

  async function refresh() {
    try {
      const [items, groups] = await Promise.all([
        apiRequest("/products"),
        apiRequest("/categories"),
      ]);
      setProducts(items);
      setCategories(groups);
    } catch {
      /* Keep sample catalog visible when the API is offline. */
    }
  }
  useEffect(() => {
    refresh();
  }, []);
  const visible = products.filter((item) =>
    `${item.name} ${item.description || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  const categoryName = (product) =>
    categories.find(
      (item) => item.id === (product.category?.id ?? product.categoryId),
    )?.name || "Uncategorized";

  async function save(event) {
    event.preventDefault();
    const body = {
      ...editing,
      name: editing.name.trim(),
      description: editing.description.trim(),
      specifications: editing.specifications.trim(),
      supplier: editing.supplier.trim(),
      deliveryMethod: editing.deliveryMethod.trim(),
      imageUrl: editing.imageUrl.trim(),
      price: Number(editing.price),
      stock: Number(editing.stock),
      category: { id: Number(editing.categoryId) },
    };
    try {
      await apiRequest(editing.id ? `/products/${editing.id}` : "/products", {
        method: editing.id ? "PUT" : "POST",
        body: jsonBody(body),
      });
      setEditing(null);
      setMessage("Product saved.");
      await refresh();
    } catch (error) {
      setMessage(`Could not save product: ${error.message}`);
    }
  }
  async function remove(product) {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    try {
      await apiRequest(`/products/${product.id}`, { method: "DELETE" });
      setMessage("Product deleted.");
      await refresh();
    } catch {
      setMessage("The API could not delete the product.");
    }
  }

  return (
    <main className="manage-page">
      <header className="manage-header">
        <div>
          <Link className="back-link" to="/">
            Back to store
          </Link>
          <h1>Manage products</h1>
          <p>Add or update products in the store.</p>
        </div>
        <button
          className="primary-btn"
          onClick={() => setEditing({ ...emptyProduct })}
        >
          Add product
        </button>
      </header>
      {message && <p className="form-message">{message}</p>}
      <label className="manage-search">
        <span>Search products</span>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      <div className="simple-table-wrap">
        <table className="simple-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <tr key={product.id}>
                <td>
                  <strong>{product.name}</strong>
                  <small>{product.description}</small>
                </td>
                <td>{categoryName(product)}</td>
                <td>${Number(product.price).toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>
                  <button
                    className="text-btn"
                    onClick={() =>
                      setEditing({
                        ...emptyProduct,
                        ...product,
                        categoryId: product.category?.id ?? product.categoryId,
                        specifications: product.specifications || "",
                        supplier: product.supplier || "",
                        deliveryMethod: product.deliveryMethod || "",
                      })
                    }
                  >
                    Edit
                  </button>
                  <button
                    className="text-btn danger"
                    onClick={() => remove(product)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {visible.length === 0 && (
          <p className="empty-state">No products found.</p>
        )}
      </div>
      {editing && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setEditing(null)
          }
        >
          <form className="simple-form" onSubmit={save}>
            <div className="form-title">
              <h2>{editing.id ? "Edit product" : "Add product"}</h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close"
              >
                ×
              </button>
            </div>
            <label>
              Name
              <input
                required
                value={editing.name}
                onChange={(event) =>
                  setEditing({ ...editing, name: event.target.value })
                }
              />
            </label>
            <label>
              Description
              <textarea
                rows="2"
                value={editing.description}
                onChange={(event) =>
                  setEditing({ ...editing, description: event.target.value })
                }
              />
            </label>
            <label>
              Specifications
              <textarea
                rows="2"
                value={editing.specifications}
                onChange={(event) =>
                  setEditing({ ...editing, specifications: event.target.value })
                }
              />
            </label>
            <label>
              Image URL
              <input
                type="url"
                value={editing.imageUrl || ""}
                onChange={(event) =>
                  setEditing({ ...editing, imageUrl: event.target.value })
                }
                placeholder="https://…"
              />
            </label>
            <div className="form-row">
              <label>
                Price
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={editing.price}
                  onChange={(event) =>
                    setEditing({ ...editing, price: event.target.value })
                  }
                />
              </label>
              <label>
                Stock
                <input
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={editing.stock}
                  onChange={(event) =>
                    setEditing({ ...editing, stock: event.target.value })
                  }
                />
              </label>
            </div>
            <div className="form-row">
              <label>
                Supplier
                <input
                  value={editing.supplier}
                  onChange={(event) =>
                    setEditing({ ...editing, supplier: event.target.value })
                  }
                />
              </label>
              <label>
                Delivery method
                <input
                  value={editing.deliveryMethod}
                  onChange={(event) =>
                    setEditing({
                      ...editing,
                      deliveryMethod: event.target.value,
                    })
                  }
                />
              </label>
            </div>
            <label>
              Category
              <select
                required
                value={editing.categoryId || ""}
                onChange={(event) =>
                  setEditing({ ...editing, categoryId: event.target.value })
                }
              >
                <option value="">Select a category</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </label>
            <button className="primary-btn" type="submit">
              Save product
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
