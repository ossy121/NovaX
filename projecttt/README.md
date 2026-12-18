# NovaX - Product Store Website

A modern, responsive e-commerce website for selling your products.

## Features

- ✅ Product showcase with card layout
- ✅ Responsive design for all devices
- ✅ Dark/light theme support
- ✅ Smooth scrolling navigation
- ✅ Mobile-friendly hamburger menu
- ✅ CSS animations on scroll
- ✅ Contact form with validation
- ✅ Optimized for Vercel deployment

## Technology

- HTML5
- CSS3 (with CSS Variables)
- JavaScript (ES6+)
- No frameworks - lightweight and fast

## Development

### Prerequisites

- Any modern web browser
- Node.js (for Vercel deployment)

### Running Locally

```bash
# Simple way using Python (if available)
python -m http.server 3000

# Or using Node.js http-server
npx http-server

# Or just open index.html in your browser
# Then visit http://localhost:3000
```

### Deploying to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Or use the Vercel dashboard:
1. Go to [vercel.com](https://vercel.com)
2. Create a new project
3. Import your Git repository
4. The site will auto-deploy

## Project Structure

```
novax-website/
├── index.html      # Main HTML file
├── styles.css      # Styles with CSS variables
├── script.js       # Interactive JavaScript
├── vercel.json     # Vercel deployment config
└── README.md       # This file
```

## Customization

- **Colors**: Edit `:root` variables in `styles.css`
- **Products**: Modify the product cards in `index.html` section
- **Content**: Update text in `index.html`
- **Messages**: Adjust in `script.js`
- **Contact form**: Connect to your email backend

## Adding Your Products

Replace the sample product cards in `index.html`:

```html
<div class="product-card">
    <div class="product-image">
        <!-- Add your product image here -->
    </div>
    <h3>Your Product Name</h3>
    <p class="price">$YourPrice</p>
    <button class="btn" onclick="buyNow('Your Product Name')">Buy Now</button>
</div>
```

## Author

🤖 Generated with [Claude Code](https://claude.com/claude-code)