import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../services/api';

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'Israel',
    paymentMethod: 'credit_card',
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await orderAPI.create({
        shippingAddress: formData,
        paymentMethod: formData.paymentMethod,
        notes: formData.notes
      });

      alert(`Order placed successfully! Order #${data.orderNumber}`);
      await clearCart();
      navigate('/orders');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to create order');
    } finally {
      setLoading(false);
    }
  };

  const subtotal = cart.total;
  const shipping = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.17;
  const total = subtotal + shipping + tax;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="card">
            <h2 className="text-xl font-bold mb-6">Shipping Information</h2>

            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input name="fullName" value={formData.fullName} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone *</label>
                <input name="phone" value={formData.phone} onChange={handleChange} className="input" required />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Address Line 1 *</label>
              <input name="addressLine1" value={formData.addressLine1} onChange={handleChange} className="input" required />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Address Line 2</label>
              <input name="addressLine2" value={formData.addressLine2} onChange={handleChange} className="input" />
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-2">City *</label>
                <input name="city" value={formData.city} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">State *</label>
                <input name="state" value={formData.state} onChange={handleChange} className="input" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Postal Code *</label>
                <input name="postalCode" value={formData.postalCode} onChange={handleChange} className="input" required />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Payment Method</label>
              <select name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} className="input">
                <option value="credit_card">Credit Card</option>
                <option value="debit_card">Debit Card</option>
                <option value="cash_on_delivery">Cash on Delivery</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Order Notes (Optional)</label>
              <textarea name="notes" value={formData.notes} onChange={handleChange} className="input" rows="3"></textarea>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary w-full">
              {loading ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>

        <div className="lg:col-span-1">
          <div className="card sticky top-20">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            
            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span>Subtotal ({cart.items.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (17%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
