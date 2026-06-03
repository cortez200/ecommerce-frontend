'use client';
import { useState, useEffect } from 'react';

const API_BASE_URL = 'https://backend-examen-fodv.onrender.com';

export default function ProductForm({ onProductCreated, editingProduct, clearEditing }) {
  const [formData, setFormData] = useState({ name: '', description: '', price: '', stock: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setFormData({
        name: editingProduct.name,
        description: editingProduct.description || '',
        price: editingProduct.price,
        stock: editingProduct.stock
      });
    } else {
      setFormData({ name: '', description: '', price: '', stock: '' });
    }
  }, [editingProduct]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Conectamos las rutas directamente a tu backend de Render
    const url = editingProduct 
      ? `${API_BASE_URL}/api/products/${editingProduct.id}`
      : `${API_BASE_URL}/api/products`;
    
    const method = editingProduct ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          stock: parseInt(formData.stock)
        })
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || result.errors?.[0] || 'Error en la operación');
      }

      setFormData({ name: '', description: '', price: '', stock: '' });
      if (clearEditing) clearEditing();
      if (onProductCreated) onProductCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`p-6 rounded-2xl shadow-xl border transition-all sticky top-6 ${editingProduct ? 'bg-amber-50/60 border-amber-200' : 'bg-white border-gray-100'}`}>
      <div className="flex items-center space-x-2 mb-6">
        <span className="text-2xl">{editingProduct ? '✏️' : '✨'}</span>
        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">
          {editingProduct ? 'Modificar Producto' : 'Nuevo Producto'}
        </h2>
      </div>

      {error && (
        <div className="bg-rose-50 border-l-4 border-rose-500 text-rose-700 px-4 py-3 rounded-xl mb-5 text-sm">
          <p className="font-semibold">Ups, revisa esto:</p>
          <p className="opacity-90">{error}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Nombre Comercial</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
            placeholder="Ej. Zapatillas HyperBoost"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Descripción Breve</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="2"
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white resize-none"
            placeholder="Características principales..."
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Precio ($)</label>
            <input
              type="number"
              step="0.01"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Stock</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl text-black focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
              placeholder="0"
            />
          </div>
        </div>

        <div className="space-y-2">
          <button
            type="submit"
            disabled={loading}
            className={`w-full p-3 rounded-xl font-bold shadow-md transform hover:-translate-y-0.5 transition-all ${
              editingProduct 
                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white' 
                : 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white'
            }`}
          >
            {loading ? 'Guardando cambios...' : editingProduct ? 'Guardar Cambios' : 'Publicar Producto'}
          </button>

          {editingProduct && (
            <button
              type="button"
              onClick={clearEditing}
              className="w-full bg-slate-200 text-slate-700 p-2 rounded-xl text-sm font-semibold hover:bg-slate-300 transition"
            >
              Cancelar Edición
            </button>
          )}
        </div>
      </form>
    </div>
  );
}