'use client';

import { useState, useEffect } from 'react';
import Upload from '../../components/Upload';

export default function ProductsTable() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]); // Store all products for filtering
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      if (response.ok) {
        const data = await response.json();
        setAllProducts(data);
        // Apply current filter
        applyFilter(selectedCategory, data);
      } else {
        const errorData = await response.json();
        console.error('Error fetching products:', errorData);
        alert(`Failed to fetch products: ${errorData.error || errorData.details || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
      alert(`Error fetching products: ${error.message}`);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      if (response.ok) {
        const data = await response.json();
        setCategories(data);
      } else {
        console.error('Error fetching categories');
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const applyFilter = (categoryId, productsToFilter = null) => {
    const productsList = productsToFilter !== null ? productsToFilter : allProducts;
    
    if (!categoryId || categoryId === '') {
      setProducts(productsList);
    } else {
      const filtered = productsList.filter(
        (product) => product.categoryId === categoryId
      );
      setProducts(filtered);
    }
  };

  const handleCategoryFilterChange = (e) => {
    const categoryId = e.target.value;
    setSelectedCategory(categoryId);
    applyFilter(categoryId);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const response = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchProducts();
      }
    }
  };

  const handleUpdate = async (updatedProduct) => {
    const response = await fetch(`/api/products?id=${updatedProduct.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedProduct),
    });

    if (response.ok) {
      setEditingProduct(null);
      fetchProducts();
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4 text-sm">
      {editingProduct && (
        <EditProductForm
          product={editingProduct}
          onCancel={() => setEditingProduct(null)}
          onSave={handleUpdate}
        />
      )}

      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Products</h1>
        <a
          href="/products-squadlink"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Product
        </a>
      </div>

      {/* Category Filter */}
      <div className="mb-4">
        <label htmlFor="categoryFilter" className="block text-sm font-medium mb-2">
          Filter by Category:
        </label>
        <select
          id="categoryFilter"
          value={selectedCategory}
          onChange={handleCategoryFilterChange}
          className="border border-gray-300 rounded px-3 py-2 text-sm min-w-[200px]"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>
        {selectedCategory && (
          <span className="ml-2 text-sm text-gray-600">
            ({products.length} product{products.length !== 1 ? 's' : ''} found)
          </span>
        )}
      </div>

      <table className="table-auto w-full border-collapse border border-gray-200 mb-4">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Order</th>
            <th className="border p-2">Title</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Color</th>
            <th className="border p-2">Image</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan="6" className="border p-4 text-center text-gray-500">
                {selectedCategory
                  ? 'No products found for the selected category.'
                  : 'No products found.'}
              </td>
            </tr>
          ) : (
            products.map((product) => (
              <tr key={product.id}>
                <td className="border p-2">{product.order ?? 0}</td>
                <td className="border p-2">{product.title}</td>
                <td className="border p-2">{product.category?.title || '-'}</td>
                <td className="border p-2">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-6 h-6 border border-gray-300 rounded"
                      style={{ backgroundColor: product.color?.hexCode || '#fff' }}
                    />
                    <span>{product.color?.name || '-'}</span>
                  </div>
                </td>
                <td className="border p-2">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-16 h-16 object-cover"
                    />
                  )}
                </td>
                <td className="border p-2">
                  <button
                    onClick={() => setEditingProduct(product)}
                    className="bg-yellow-500 text-white px-2 py-1 mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-500 text-white px-2 py-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function EditProductForm({ product, onCancel, onSave }) {
  const [title, setTitle] = useState(product.title);
  const [categoryId, setCategoryId] = useState(product.categoryId);
  const [colorId, setColorId] = useState(product.colorId);
  const [image, setImage] = useState(product.image || '');
  const [order, setOrder] = useState(product.order ?? 0);
  const [categories, setCategories] = useState([]);
  const [colors, setColors] = useState([]);

  useEffect(() => {
    fetchCategories();
    fetchColors();
  }, []);

  const fetchCategories = async () => {
    const response = await fetch('/api/categories');
    if (response.ok) {
      const data = await response.json();
      setCategories(data);
    }
  };

  const fetchColors = async () => {
    const response = await fetch('/api/colors');
    if (response.ok) {
      const data = await response.json();
      setColors(data);
    }
  };

  const handleImgChange = (urls) => {
    if (Array.isArray(urls) && urls.length > 0) {
      setImage(urls[0]);
    } else if (typeof urls === 'string') {
      setImage(urls);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...product,
      title,
      categoryId,
      colorId,
      image,
      order: parseInt(order) || 0,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="text-sm border p-4 bg-gray-100 rounded mb-6"
    >
      <h2 className="text-xl font-bold mb-4">Edit Product</h2>

      {/* Title */}
      <div className="mb-4">
        <label className="block font-medium">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border p-2"
          required
        />
      </div>

      {/* Category */}
      <div className="mb-4">
        <label className="block font-medium">Category</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          className="w-full border p-2"
          required
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </select>
      </div>

      {/* Color */}
      <div className="mb-4">
        <label className="block font-medium">Color</label>
        <select
          value={colorId}
          onChange={(e) => setColorId(e.target.value)}
          className="w-full border p-2"
          required
        >
          <option value="">Select a color</option>
          {colors.map((color) => (
            <option key={color.id} value={color.id}>
              {color.name} ({color.hexCode})
            </option>
          ))}
        </select>
      </div>

      {/* Image Upload */}
      <div className="mb-4">
        <label className="block font-medium">Image</label>
        <Upload onFilesUpload={handleImgChange} />
        {image && (
          <div className="mt-2">
            <img
              src={image}
              alt="Uploaded"
              className="w-32 h-32 object-cover border rounded"
            />
          </div>
        )}
      </div>

      {/* Order */}
      <div className="mb-4">
        <label className="block font-medium">Order</label>
        <input
          type="number"
          value={order}
          onChange={(e) => setOrder(e.target.value)}
          className="w-full border p-2"
          min="0"
          placeholder="0"
        />
        <p className="text-xs text-gray-500 mt-1">
          The position of this product within its category (lower numbers appear first)
        </p>
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-4">
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          Save
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

