import { useEffect, useState } from "react";
import { apiRequest, jsonBody } from "../data/api";
import { mockCategories, mockProducts } from "../data/mockData";

export default function CategoriesPage() {
  const [categories, setCategories] = useState(mockCategories);
  const [products, setProducts] = useState(mockProducts);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [live, setLive] = useState(false);
  const [notice, setNotice] = useState("");
  async function refresh() {
    try {
      const [groups, items] = await Promise.all([
        apiRequest("/categories"),
        apiRequest("/products"),
      ]);
      setCategories(groups);
      setProducts(items);
      setLive(true);
    } catch {
      setLive(false);
    }
  }
  useEffect(() => {
    refresh();
  }, []);
  async function save(event) {
    event.preventDefault();
    if (!name.trim()) return;
    try {
      await apiRequest(editingId ? `/categories/${editingId}` : "/categories", {
        method: editingId ? "PUT" : "POST",
        body: jsonBody({ name: name.trim() }),
      });
      setName("");
      setEditingId(null);
      setNotice("Category saved.");
      await refresh();
    } catch {
      setNotice(
        "Could not save category. Check that the API server is running.",
      );
    }
  }
  async function remove(item) {
    if (
      products.some(
        (product) => (product.category?.id ?? product.categoryId) === item.id,
      )
    ) {
      setNotice("This category still has products. Move them first.");
      return;
    }
    if (!window.confirm(`Delete “${item.name}”?`)) return;
    try {
      await apiRequest(`/categories/${item.id}`, { method: "DELETE" });
      setNotice("Category deleted.");
      await refresh();
    } catch {
      setNotice("Could not delete this category.");
    }
  }
  const countFor = (item) =>
    products.filter(
      (product) => (product.category?.id ?? product.categoryId) === item.id,
    ).length;
  return (
    <div className="page manage-page">
      <header className="page-header">
        <div>
          <a className="back-link" href="/">
            Back to store
          </a>
          <p className="eyebrow">{live ? "Live catalog" : "Sample catalog"}</p>
          <h1>Manage categories</h1>
        </div>
      </header>
      {notice && (
        <div className="notice" role="status">
          {notice}
          <button onClick={() => setNotice("")} aria-label="Dismiss">
            ×
          </button>
        </div>
      )}
      <div className="category-layout">
        <form className="panel category-form" onSubmit={save}>
          <p className="eyebrow">
            {editingId ? "Edit category" : "New category"}
          </p>
          <h2>{editingId ? "Update a group" : "Create a group"}</h2>
          <label>
            Category name
            <input
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="For example, Lighting"
              required
            />
          </label>
          <div className="modal-actions">
            <button type="submit" className="primary-btn">
              {editingId ? "Save changes" : "Add category"}
            </button>
            {editingId && (
              <button
                type="button"
                className="secondary-btn"
                onClick={() => {
                  setName("");
                  setEditingId(null);
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
        <section className="category-list">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Browse</p>
              <h2>All categories</h2>
            </div>
            <span className="count-pill">{categories.length}</span>
          </div>
          {categories.map((item, index) => (
            <article className="category-row" key={item.id}>
              <span className={`category-icon tone-${index % 4}`}>
                {item.name.slice(0, 1).toUpperCase()}
              </span>
              <div className="category-name">
                <strong>{item.name}</strong>
                <small>
                  {countFor(item)}{" "}
                  {countFor(item) === 1 ? "product" : "products"}
                </small>
              </div>
              <div className="row-actions">
                <button
                  className="text-btn"
                  onClick={() => {
                    setName(item.name);
                    setEditingId(item.id);
                  }}
                >
                  Edit
                </button>
                <button
                  className="text-btn danger"
                  onClick={() => remove(item)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
          {categories.length === 0 && (
            <div className="empty-state">
              No categories yet. Add your first category.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
