import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../services/api';

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const fetchOrder = async () => {
    try {
      const { data } = await orderAPI.getById(id);
      setOrder(data);
    } catch (error) {
      console.error('Error fetching order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
  if (!order) return <div className="container mx-auto px-4 py-12 text-center">Order not found</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <Link to="/orders" className="text-primary-600 hover:underline mb-4 inline-block">&larr; Back to Orders</Link>
      
      <div className="card mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h1 className="text-3xl font-bold">Order #{order.order_number}</h1>
            <p className="text-gray-600">
              Placed on {new Date(order.created_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>
          <span className={`badge ${order.status === 'delivered' ? 'badge-success' : 'badge-info'}`}>
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <h3 className="font-semibold mb-2">Shipping Address</h3>
            <p>{order.full_name}</p>
            <p>{order.phone}</p>
            <p>{order.address_line1}</p>
            {order.address_line2 && <p>{order.address_line2}</p>}
            <p>{order.city}, {order.state} {order.postal_code}</p>
            <p>{order.country}</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Payment Method</h3>
            <p className="capitalize">{order.payment_method.replace('_', ' ')}</p>
          </div>
        </div>

        {order.notes && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Order Notes</h3>
            <p className="text-gray-600">{order.notes}</p>
          </div>
        )}
      </div>

      <div className="card mb-6">
        <h2 className="text-xl font-bold mb-4">Order Items</h2>
        <div className="space-y-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex gap-4 pb-4 border-b last:border-0">
              <img src={item.image_url} alt={item.product_name} className="w-20 h-20 object-cover rounded" />
              <div className="flex-1">
                <h4 className="font-semibold">{item.product_name}</h4>
                <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                <p className="text-sm text-gray-600">Price: ${item.unit_price}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">${item.total_price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${order.subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Shipping</span>
            <span>${order.shipping_cost}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>${order.tax}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span className="text-primary-600">${order.total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
