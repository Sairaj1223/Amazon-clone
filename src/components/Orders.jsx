import React, { useState } from 'react';
import { X, Package, Truck, CheckCircle, Clock } from 'lucide-react';

const Orders = ({ isOpen, onClose, user }) => {
  const [orders] = useState([
    {
      id: 'ORD-12345',
      date: '2025-01-15',
      total: 1199.99,
      status: 'delivered',
      items: [
        {
          name: 'Apple iPhone 15 Pro Max (256GB) - Natural Titanium',
          price: 1199.99,
          quantity: 1,
          image: 'https://tse4.mm.bing.net/th/id/OIP.rm3dOKpO94Uc7NdU-y-t5wHaHa?pid=Api&P=0&h=180'
        }
      ]
    },
    {
      id: 'ORD-12346',
      date: '2025-01-10',
      total: 349.99,
      status: 'shipped',
      items: [
        {
          name: 'Sony WH-1000XM5 Wireless Noise Cancelling Headphones',
          price: 349.99,
          quantity: 1,
          image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400'
        }
      ]
    }
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'delivered':
        return 'Delivered on Jan 18, 2025';
      case 'shipped':
        return 'Arriving tomorrow';
      default:
        return 'Processing';
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Your Orders</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
              <X className="w-6 h-6" />
            </button>
          </div>

          {!user ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 mb-4">Please sign in to view your orders</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">You haven't placed any orders yet</p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        {getStatusIcon(order.status)}
                        <span className="font-semibold capitalize">{order.status}</span>
                      </div>
                      <p className="text-sm text-gray-600">{getStatusText(order.status)}</p>
                      <p className="text-sm text-gray-600">Order #: {order.id}</p>
                      <p className="text-sm text-gray-600">Placed on: {order.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">${order.total.toFixed(2)}</p>
                      <button className="text-blue-600 hover:text-blue-800 text-sm mt-2">
                        View order details
                      </button>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    {order.items.map((item, index) => (
                      <div key={index} className="flex gap-4 mb-4 last:mb-0">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                          <p className="text-gray-600">Qty: {item.quantity}</p>
                          <p className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</p>
                        </div>
                        <div>
                          <button className="text-blue-600 hover:text-blue-800 text-sm">
                            Buy it again
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t pt-4 flex gap-4">
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Track package
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Return items
                    </button>
                    <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      Leave seller feedback
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Orders;