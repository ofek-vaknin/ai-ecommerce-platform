import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../services/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await orderAPI.getAll();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'badge-warning',
      processing: 'badge-info',
      shipped: 'badge-info',
      delivered: 'badge-success',
      cancelled: 'bg-red-100 text-red-800'
    };
    return colors[status] || 'badge-info';
  };

  if (loading) return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">You haven't placed any orders yet</p>
          <Link to="/products" className="btn btn-primary">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card">
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="font-semibold text-lg">Order #{order.order_number}</h3>
                  <p className="text-sm text-gray-600">
                    {new Date(order.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </p>
                </div>
                <span className={`badge ${getStatusColor(order.status)}`}>
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Shipping Address</p>
                  <p className="font-medium">{order.full_name}</p>
                  <p className="text-sm">{order.address_line1}</p>
                  <p className="text-sm">{order.city}, {order.state} {order.postal_code}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Order Total</p>
                  <p className="text-2xl font-bold text-primary-600">${order.total}</p>
                  <p className="text-sm text-gray-600">{order.item_count} item(s)</p>
                </div>
              </div>

              <Link to={`/orders/${order.id}`} className="btn btn-outline">
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
