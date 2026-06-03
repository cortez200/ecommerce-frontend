'use client';
import { useState, useEffect } from 'react';
import ProductForm from '../components/ProductForm';

const API_BASE_URL = 'https://backend-examen-fodv.onrender.com';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    try {
  
      const res = await fetch(`${API_BASE_URL}/api/products`);
      const result = await res.json();
      if (result.status === 'success') {
        setProducts(result.data);
      }
    } catch (error) {
      console.error('Error cargando productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('¿Estás seguro de que deseas eliminar este producto?')) return;

    try {
      const res = await fetch(`${API_BASE_URL}/api/products/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        if (editingProduct?.id === id) setEditingProduct(null);
        fetchProducts();
      }
    } catch (error) {
      console.error('Error al borrar:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar Superior */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-12 px-4 shadow-xl border-b border-indigo-900/30">
        <div className="max-w-7xl mx-auto text-center md:text-left md:flex md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-400/20 px-3 py-1 rounded-full text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-3">
              🚀 CRUD COMPLETADO 100%
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              Skyline Commerce Panel 🛍️
            </h1>
            <p className="text-indigo-200/70 mt-2 text-base max-w-xl font-medium">
              Sistema Fullstack listo con operaciones completas de Creación, Lectura, Actualización y Eliminación.
            </p>
          </div>
        </div>
      </div>

      {/* Grid Principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
          
          <div className="lg:col-span-1">
            <ProductForm 
              onProductCreated={fetchProducts} 
              editingProduct={editingProduct} 
              clearEditing={() => setEditingProduct(null)} 
            />
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-2xl font-black text-slate-800 mb-6 pb-4 border-b border-slate-200">
              Inventario de Artículos ({products.length})
            </h2>
            
            {loading ? (
              <p className="text-slate-400 text-center py-10">Cargando almacén...</p>
            ) : products.length === 0 ? (
              <p className="text-slate-400 text-center py-10 bg-white rounded-2xl border border-dashed">No hay productos disponibles.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div key={product.id} className="group bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300">
                    
                    {/* Imagen */}
                    <div className="p-6 flex justify-center bg-slate-50 relative h-52 border-b">
                      <img src={product.image_url} alt={product.name} className="h-full object-contain" />
                      <span className="absolute top-3 right-3 bg-slate-900 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        ID: #{product.id}
                      </span>
                    </div>

                    {/* Datos */}
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-base font-bold text-slate-800 truncate">{product.name}</h3>
                        <p className="text-slate-400 text-xs mt-1 line-clamp-2 min-h-[2rem]">{product.description}</p>
                      </div>

                      <div className="mt-4 pt-4 border-t flex items-center justify-between">
                        <span className="text-xl font-black text-slate-900">${parseFloat(product.price).toFixed(2)}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${product.stock > 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                          {product.stock > 0 ? `${product.stock} und.` : 'Agotado'}
                        </span>
                      </div>

                      {/* 🛠️ BOTONES DE ACCIÓN */}
                      <div className="mt-4 pt-3 border-t grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setEditingProduct(product)}
                          className="flex items-center justify-center space-x-1 p-2 bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold rounded-xl text-xs transition"
                        >
                          <span>✏️</span> <span>Editar</span>
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="flex items-center justify-center space-x-1 p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold rounded-xl text-xs transition"
                        >
                          <span>🗑️</span> <span>Eliminar</span>
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </main>
  );
}