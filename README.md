# Louis Buitton Luxury Store

A modern, responsive e-commerce website inspired by Louis Buitton's luxury brand aesthetic. Built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- **Luxury Design**: Elegant, sophisticated UI with Louis Buitton-inspired color scheme
- **Product Catalog**: Browse luxury handbags, accessories, shoes, and jewelry
- **Shopping Cart**: Add, remove, and manage items with real-time updates
- **Checkout Process**: Complete order form with shipping and payment information
- **Payment Integration**: Secure payment processing with order confirmation
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **TypeScript**: Full type safety and better development experience

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API
- **Payment**: Stripe integration ready

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── components/          # Reusable UI components
│   ├── context/            # React Context for state management
│   ├── data/               # Product data and mock data
│   ├── globals.css         # Global styles and Tailwind imports
│   ├── layout.tsx          # Root layout component
│   ├── page.tsx            # Homepage
│   ├── cart/               # Shopping cart page
│   ├── checkout/           # Checkout form page
│   ├── payment/            # Payment processing page
│   └── products/           # Product catalog page
├── public/                 # Static assets
└── package.json            # Dependencies and scripts
```

## Key Features

### Homepage
- Hero section with luxury branding
- Featured products showcase
- Brand values and features
- Newsletter subscription

### Product Catalog
- Filter by category (Handbags, Shoes, Accessories, Jewelry)
- Price range filtering
- Sort by name or price
- Responsive product grid

### Shopping Cart
- Add/remove items
- Quantity management
- Real-time total calculation
- Order summary

### Checkout Process
- Shipping information form
- Payment details form
- Form validation
- Order summary

### Payment Processing
- Secure payment simulation
- Order confirmation
- Receipt generation
- Success page

## Customization

### Colors
The design uses a custom color palette inspired by Louis Buitton:
- `lv-brown`: #8B4513 (Primary brown)
- `lv-gold`: #D4AF37 (Accent gold)
- `lv-cream`: #F5F5DC (Background cream)
- `lv-dark`: #2C2C2C (Text dark)

### Fonts
- **Playfair Display**: For headings and luxury typography
- **Inter**: For body text and UI elements

## Deployment

1. **Build the Project**
   ```bash
   npm run build
   ```

2. **Start Production Server**
   ```bash
   npm start
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is for educational purposes. Louis Buitton is a trademark of LVMH.

## Support

For questions or support, please open an issue in the repository.
