export const mockUsers = [
  { id: 1, name: 'Alex Student', email: 'alex@example.com', address: 'University Street 10' },
  { id: 2, name: 'Mia Manager', email: 'mia@example.com', address: 'Business Ave 25' },
];

export const mockProducts = [
  { id: 1, name: 'Laptop Pro', description: 'Business-class laptop', price: 2499.99, stock: 10, categoryId: 1 },
  { id: 2, name: 'Wireless Mouse', description: 'Ergonomic mouse', price: 59.99, stock: 50, categoryId: 2 },
  { id: 3, name: 'Mechanical Keyboard', description: 'RGB keyboard', price: 129.99, stock: 20, categoryId: 2 },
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
