# Restaurant Menu App Template

## Redux Slices

**menuSlice.js**
```javascript
initialState = {
  menu: {
    Pizzas: [
      { id: 1, name: 'Margherita', price: 12, image: '🍕', category: 'Pizzas' },
      { id: 2, name: 'Pepperoni', price: 14, image: '🍕', category: 'Pizzas' }
    ],
    Burgers: [
      { id: 3, name: 'Classic', price: 10, image: '🍔', category: 'Burgers' }
    ],
    Desserts: [
      { id: 4, name: 'Cheesecake', price: 8, image: '🍰', category: 'Desserts' }
    ]
  },
  status: 'idle'
}
```

**cartSlice.js** - Same as ecommerce!
```javascript
addToCart: Add item
removeFromCart: Remove item
updateQuantity: Change quantity
clearCart: Clear all
```

**orderSlice.js**
```javascript
createOrder: Convert cart to order
orderHistory: Store past orders
orderStatus: pending, confirmed, delivered
```

## Components

**MenuItem.jsx** - Product card with customize button
- Show price, image, description
- Customize button opens modal for toppings/size
- Add to cart button

**OrderForm.jsx** (Dynamic)
```javascript
fields = [
  { name: 'name', type: 'text', required: true },
  { name: 'phone', type: 'tel', required: true },
  { name: 'address', type: 'textarea', required: true },
  { name: 'paymentMethod', type: 'select', options: ['Card', 'Cash'] },
  { name: 'specialInstructions', type: 'textarea' }
]
```

## Pages

**MenuPage.jsx** - Browse menu by category
**CartPage.jsx** - Review cart, apply coupon
**OrderPage.jsx** - Checkout form
**OrderStatusPage.jsx** - Track order

## Key Differences from E-Commerce
- Categories predefined (Pizza, Burger, etc.)
- Customization options (toppings, size)
- Order tracking
- Delivery time estimation

**Difficulty: MEDIUM** - Similar to ecommerce!
