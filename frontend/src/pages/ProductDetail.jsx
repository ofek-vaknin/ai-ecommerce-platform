import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchProduct();
  }, [slug]);

  const fetchProduct = async () => {
    try {
      const { data } = await productAPI.getBySlug(slug);
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      setAdding(true);
      await addToCart(product.id, quantity);
      alert('Added to cart!');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  if (!product) return <div className="container mx-auto px-4 py-12 text-center">Product not found</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <img src={product.image_url} alt={product.name} className="w-full rounded-lg shadow-lg" />
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-gray-600 mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-4xl font-bold text-primary-600">${product.price}</span>
            {product.compare_at_price && (
              <span className="text-2xl text-gray-500 line-through">${product.compare_at_price}</span>
            )}
          </div>

          <div className="mb-6">
            <span className={`badge ${product.quantity > 0 ? 'badge-success' : 'bg-red-100 text-red-800'}`}>
              {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of stock'}
            </span>
          </div>

          {product.quantity > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <input
                type="number"
                min="1"
                max={product.quantity}
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                className="input w-32"
              />
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={product.quantity === 0 || adding}
            className="btn btn-primary w-full md:w-auto px-8 py-3 text-lg"
          >
            {adding ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
