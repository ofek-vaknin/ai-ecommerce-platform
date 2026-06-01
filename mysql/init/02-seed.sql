USE ecommerce_db;

-- Categories
INSERT INTO categories (name, slug, description, image_url) VALUES
('Electronics', 'electronics', 'Latest gadgets and devices', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400'),
('Clothing', 'clothing', 'Fashion and apparel', 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400'),
('Books', 'books', 'Books and literature', 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400'),
('Home', 'home', 'Home and garden', 'https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400'),
('Sports', 'sports', 'Sports equipment', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400');

-- Products
INSERT INTO products (category_id, name, slug, description, price, compare_at_price, sku, quantity, is_featured, image_url) VALUES
(1, 'Wireless Headphones', 'wireless-headphones', 'Premium wireless headphones with noise cancellation', 149.99, 199.99, 'ELEC-001', 50, TRUE, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'),
(1, 'Smart Watch', 'smart-watch', 'Fitness tracking smartwatch', 299.99, 399.99, 'ELEC-002', 30, TRUE, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'),
(1, 'Bluetooth Speaker', 'bluetooth-speaker', 'Portable waterproof speaker', 79.99, 99.99, 'ELEC-003', 75, FALSE, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500'),
(1, 'Wireless Charger', 'wireless-charger', 'Fast wireless charging pad', 29.99, 39.99, 'ELEC-004', 100, FALSE, 'https://images.unsplash.com/photo-1591290619762-c588f0e8e0f7?w=500'),
(2, 'Cotton T-Shirt', 'cotton-tshirt', 'Comfortable cotton t-shirt', 24.99, 34.99, 'CLTH-001', 200, FALSE, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'),
(2, 'Denim Jeans', 'denim-jeans', 'Classic fit denim jeans', 59.99, 79.99, 'CLTH-002', 150, TRUE, 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500'),
(2, 'Leather Jacket', 'leather-jacket', 'Genuine leather jacket', 249.99, 349.99, 'CLTH-003', 25, TRUE, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'),
(2, 'Running Shoes', 'running-shoes', 'Lightweight running shoes', 89.99, 119.99, 'CLTH-004', 80, FALSE, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'),
(3, 'Programming Guide', 'programming-guide', 'Complete programming guide', 49.99, 59.99, 'BOOK-001', 100, TRUE, 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500'),
(3, 'Mindfulness Book', 'mindfulness-book', 'Guide to mindfulness', 19.99, 24.99, 'BOOK-002', 120, FALSE, 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500'),
(4, 'Smart LED Bulbs', 'smart-led-bulbs', 'WiFi smart LED bulbs 4-pack', 39.99, 49.99, 'HOME-001', 150, FALSE, 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=500'),
(4, 'Indoor Plants', 'indoor-plants', 'Set of 5 indoor plants', 69.99, 89.99, 'HOME-002', 60, TRUE, 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500'),
(5, 'Yoga Mat', 'yoga-mat', 'Premium non-slip yoga mat', 44.99, 59.99, 'SPRT-001', 100, FALSE, 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500'),
(5, 'Dumbbells Set', 'dumbbells-set', 'Adjustable dumbbells', 299.99, 399.99, 'SPRT-002', 30, TRUE, 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=500'),
(5, 'Resistance Bands', 'resistance-bands', 'Complete resistance band set', 29.99, 39.99, 'SPRT-003', 120, FALSE, 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=500');

-- Demo user (password: Demo@123456)
INSERT INTO users (email, password_hash, first_name, last_name, phone, role) VALUES
('demo@example.com', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewY5GyYILSfVqZTi', 'Demo', 'User', '+972501234567', 'customer');

-- Demo address
INSERT INTO addresses (user_id, is_default, full_name, phone, address_line1, city, state, postal_code, country) VALUES
(1, TRUE, 'Demo User', '+972501234567', '123 Main St', 'Tel Aviv', 'Tel Aviv', '6789012', 'Israel');
