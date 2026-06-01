const db = require('../config/database');

exports.createOrder = async (req, res) => {
  const connection = await db.getConnection();
  
  try {
    await connection.beginTransaction();

    const { shippingAddress, paymentMethod, notes } = req.body;

    // Get cart items
    const [cartItems] = await connection.query(`
      SELECT c.*, p.name, p.price, p.quantity as stock
      FROM cart c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ?
    `, [req.user.userId]);

    if (cartItems.length === 0) {
      await connection.rollback();
      return res.status(400).json({ message: 'Cart is empty' });
    }

    // Check stock
    for (const item of cartItems) {
      if (item.stock < item.quantity) {
        await connection.rollback();
        return res.status(400).json({ message: `Insufficient stock for ${item.name}` });
      }
    }

    // Create address
    const [addressResult] = await connection.query(
      'INSERT INTO addresses (user_id, full_name, phone, address_line1, address_line2, city, state, postal_code, country) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [req.user.userId, shippingAddress.fullName, shippingAddress.phone, shippingAddress.addressLine1, 
       shippingAddress.addressLine2 || null, shippingAddress.city, shippingAddress.state, 
       shippingAddress.postalCode, shippingAddress.country || 'Israel']
    );

    // Calculate totals
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.17; // 17% VAT
    const shippingCost = subtotal > 100 ? 0 : 10;
    const total = subtotal + tax + shippingCost;

    // Generate order number
    const orderNumber = 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();

    // Create order
    const [orderResult] = await connection.query(
      'INSERT INTO orders (order_number, user_id, status, subtotal, tax, shipping_cost, total, payment_method, shipping_address_id, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [orderNumber, req.user.userId, 'pending', subtotal, tax, shippingCost, total, paymentMethod, addressResult.insertId, notes || null]
    );

    // Create order items and update stock
    for (const item of cartItems) {
      await connection.query(
        'INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?, ?)',
        [orderResult.insertId, item.product_id, item.name, item.quantity, item.price, item.price * item.quantity]
      );

      await connection.query(
        'UPDATE products SET quantity = quantity - ? WHERE id = ?',
        [item.quantity, item.product_id]
      );
    }

    // Clear cart
    await connection.query('DELETE FROM cart WHERE user_id = ?', [req.user.userId]);

    await connection.commit();

    res.status(201).json({
      message: 'Order created successfully',
      orderId: orderResult.insertId,
      orderNumber,
      total
    });
  } catch (error) {
    await connection.rollback();
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Failed to create order' });
  } finally {
    connection.release();
  }
};

exports.getOrders = async (req, res) => {
  try {
    const [orders] = await db.query(`
      SELECT o.*, a.full_name, a.address_line1, a.city, a.state, a.postal_code,
             (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as item_count
      FROM orders o
      JOIN addresses a ON o.shipping_address_id = a.id
      WHERE o.user_id = ?
      ORDER BY o.created_at DESC
    `, [req.user.userId]);

    res.json(orders);
  } catch (error) {
    console.error('Get orders error:', error);
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const [orders] = await db.query(`
      SELECT o.*, a.full_name, a.phone, a.address_line1, a.address_line2, a.city, a.state, a.postal_code, a.country
      FROM orders o
      JOIN addresses a ON o.shipping_address_id = a.id
      WHERE o.id = ? AND o.user_id = ?
    `, [id, req.user.userId]);

    if (orders.length === 0) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const [items] = await db.query(`
      SELECT oi.*, p.image_url
      FROM order_items oi
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE oi.order_id = ?
    `, [id]);

    res.json({ ...orders[0], items });
  } catch (error) {
    console.error('Get order error:', error);
    res.status(500).json({ message: 'Failed to fetch order' });
  }
};
