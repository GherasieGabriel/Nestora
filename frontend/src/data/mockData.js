export const mockUsers = [
  { id: 1, name: 'Alex Student', email: 'alex@example.com', address: 'University Street 10' },
  { id: 2, name: 'Mia Manager', email: 'mia@example.com', address: 'Business Ave 25' },
];

export const mockProducts = [
  { id: 1, name: 'Laptop Pro', description: 'Business-class laptop', price: 2499.99, stock: 10, categoryId: 1 },
  { id: 2, name: 'Wireless Mouse', description: 'Ergonomic mouse', price: 59.99, stock: 50, categoryId: 2 },
  { id: 3, name: 'Mechanical Keyboard', description: 'RGB keyboard', price: 129.99, stock: 20, categoryId: 2 },
  { id: 4, name: 'Studio Headphones', description: 'Comfortable over-ear headphones with balanced sound.', price: 189.00, stock: 18, categoryId: 1 },
  { id: 5, name: 'Portable Bluetooth Speaker', description: 'Compact speaker with room-filling sound.', price: 79.00, stock: 32, categoryId: 1 },
  { id: 6, name: '4K Webcam', description: 'A crisp camera for calls, streaming, and recording.', price: 119.00, stock: 14, categoryId: 1 },
  { id: 7, name: 'USB-C Hub', description: 'Seven useful ports in a travel-ready aluminum hub.', price: 48.00, stock: 40, categoryId: 2 },
  { id: 8, name: 'Wireless Charging Pad', description: 'A simple fast-charging pad for your desk or nightstand.', price: 34.00, stock: 45, categoryId: 2 },
  { id: 9, name: 'Laptop Stand', description: 'Adjustable aluminum stand for a more comfortable setup.', price: 64.00, stock: 25, categoryId: 3 },
  { id: 10, name: 'Desk Lamp', description: 'Dimmable warm and cool light with a minimal profile.', price: 52.00, stock: 21, categoryId: 3 },
  { id: 11, name: 'Woven Desk Mat', description: 'A soft, durable surface to bring your workspace together.', price: 29.00, stock: 36, categoryId: 3 },
  { id: 12, name: 'Ceramic Coffee Tumbler', description: 'Reusable insulated tumbler with a secure lid.', price: 24.00, stock: 50, categoryId: 3 },
  { id: 13, name: 'Noise-Canceling Earbuds', description: 'Pocket-sized earbuds with clear calls and active noise control.', price: 149.00, stock: 16, categoryId: 1 },
  { id: 14, name: '1080p Monitor', description: 'A bright, color-accurate display for everyday work.', price: 219.00, stock: 11, categoryId: 1 },
  { id: 15, name: 'Ergonomic Office Chair', description: 'Supportive adjustable seating for long work sessions.', price: 389.00, stock: 8, categoryId: 3 },
  { id: 16, name: 'Cable Organizer Set', description: 'Reusable clips and ties to keep cables neat.', price: 16.00, stock: 60, categoryId: 2 },
  { id: 17, name: 'Smart Power Strip', description: 'Surge-protected outlets with convenient USB charging.', price: 42.00, stock: 27, categoryId: 2 },
  { id: 18, name: 'Portable SSD 1TB', description: 'Fast, pocket-sized storage for files and backups.', price: 129.00, stock: 19, categoryId: 1 },
  { id: 19, name: 'Hardcover Daily Planner', description: 'Undated weekly and daily pages with a clean layout.', price: 22.00, stock: 44, categoryId: 3 },
  { id: 20, name: 'Mechanical Pencil Set', description: 'Three precision pencils with a sturdy desk case.', price: 18.00, stock: 38, categoryId: 3 },
  { id: 21, name: 'Foldable Laptop Sleeve', description: 'Padded recycled-fabric sleeve with accessory pocket.', price: 39.00, stock: 24, categoryId: 2 },
  { id: 22, name: 'Smart LED Bulb Pair', description: 'Warm-to-cool dimmable bulbs controlled from your phone.', price: 31.00, stock: 33, categoryId: 3 },
  { id: 23, name: 'Compact Document Scanner', description: 'Quick two-sided scanning for a tidy paperless office.', price: 169.00, stock: 7, categoryId: 1 },
  { id: 24, name: 'Reusable Water Bottle', description: 'Leak-resistant stainless steel bottle for everyday carry.', price: 28.00, stock: 41, categoryId: 3 },
  { id: 25, name: 'Desktop Microphone', description: 'USB microphone for clear meetings, lessons, and podcasts.', price: 99.00, stock: 13, categoryId: 1 },
];

export const mockCategories = [
  { id: 1, name: 'Electronics' },
  { id: 2, name: 'Accessories' },
  { id: 3, name: 'Home Office' },
];

export const mockOrders = [
  { id: 1, userId: 1, paymentStatus: 'UNPAID', deliveryStatus: 'UNCONFIRMED', total: 2499.99 },
  { id: 2, userId: 2, paymentStatus: 'PAID', deliveryStatus: 'SHIPPED', total: 189.98 },
];

export const mockAdmins = [
  { id: 1, name: 'Sofia Admin', email: 'sofia@nestora.com', address: 'Admin HQ', permissionLevel: 5, positionName: 'Operations Lead' },
];
