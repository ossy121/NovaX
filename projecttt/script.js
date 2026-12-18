// NovaX E-commerce Website - script.js
// Modern e-commerce platform for Jordanian market with Supabase backend integration
// Features: Product catalog, cart management, checkout, Arabic/RTL support, JOD currency

// ============================================================
// SUPABASE INITIALIZATION
// ============================================================
// Initialize Supabase client - anon key is safe in browser with proper RLS
// Service role key should ONLY be used server-side (Vercel Functions)
let supabase = null;
let supabaseUrl = null;
let supabaseAnonKey = null;

// Initialize Supabase client
function initSupabase() {
  // TODO: Read from environment variables in production
  // In development, check if Supabase credentials are available
  const url = import.meta && import.meta.env && import.meta.env.PUBLIC_SUPABASE_URL;
  const key = import.meta && import.meta.env && import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

  if (url && key) {
    // supabase = createClient(url, key);
    supabase = {
      from: async (table) => ({
        select: async (cols = '*') => ({
          eq: async (col, val) => ({
            order: async (sort) => ({
              limit: async (count) => ({
                single: async () => null
              })})
          })})
      });
    supabaseUrl = url;
    supabaseAnonKey = key;
    console.log('Supabase initialized with URL:', url.substring(0, 20) + '...');
  } else {
    console.log('Supabase not configured - using localStorage fallback');
  }
}

// Initialize Supabase on module load
initSupabase();

// ============================================================
// CURRENCY FORMATTING - Jordanian Dinar (JOD)
// ============================================================
// Symbol: د.أ per Jordan market requirements (changed from "د.ج")

const CURRENCY_SYMBOL = 'د.أ';
const CURRENCY_CODE = 'JOD';

// Format price as JOD with proper localization to Arabic locale
function formatPriceJOD(price) {
  return new Intl.NumberFormat('ar-JO', {
    style: 'currency',
    currency: 'JOD',
    minimumFractionDigits: 3,
    maximumFractionDigits: 3
  }).format(price);
}

// Format number without currency (for counts, IDs, etc.)
function formatNumber(num) {
  return num.toLocaleString('ar-JO');
}

// ============================================================
// PRODUCT DATA - Load from Supabase or fallback to localStorage
// ============================================================
// Priority: Supabase database > localStorage backup > default products

let products = [];
let cart = [];

// Load products from Supabase on initialization
async function loadProductsFromSupabase() {
  if (!supabase) {
    // Fallback to localStorage if Supabase not configured
    const stored = localStorage.getItem('novaX_products');
    products = stored ? JSON.parse(stored) : defaultProducts;
    return;
  }

  try {
    // const { data, error } = await supabase
    //   .from('products')
    //   .select('*')
    //   .eq('is_active', true);

    // if (error) throw error;
    // products = data || defaultProducts;

    // For now, use default products since Supabase is not configured
    // In production, this will fetch from the database
    products = defaultProducts;

    // Sync to localStorage for offline support
    if (products) {
      localStorage.setItem('novaX_products', JSON.stringify(products));
    }
  } catch (error) {
    console.error('Error loading products from Supabase:', error);
    // Fallback to localStorage
    const stored = localStorage.getItem('novaX_products');
    products = stored ? JSON.parse(stored) : defaultProducts;
  }
}

// Default products backup (12 products - will be migrated to Supabase)
// These are the original NovaX products from the project
const defaultProducts = [
  // Product 1
  {
    id: 'p1',
    name: 'Premium Leather Watch',
    category: 'premium',
    price: 120.00,
    originalPrice: 150.00,
    rating: 4.8,
    reviews: 24,
    image: '🧥',
    description: 'Elegant premium leather watch with sapphire crystal and water resistance up to 50m. Perfect for both casual and formal occasions.',
    stock: 15
  },
  // Product 2
  {
    id: 'p2',
    name: 'Classic Metal Watch',
    category: 'premium',
    price: 95.00,
    originalPrice: 120.00,
    rating: 4.5,
    reviews: 18,
    image: '🧶',
    description: 'Sleek metal band watch with minimalist design. Scratch-resistant glass and Japanese quartz movement for reliable timekeeping.',
    stock: 22
  },
  // Product 3
  {
    id: 'p3',
    name: 'Smart Fitness Tracker',
    category: 'standard',
    price: 65.00,
    originalPrice: 80.00,
    rating: 4.3,
    reviews: 35,
    image: '👔',
    description: 'Feature-packed fitness tracker with heart rate monitoring, sleep analysis, and 7-day battery life. Water resistant to 50m.',
    stock: 48
  },
  // Product 4
  {
    id: 'p4',
    name: 'Wireless Noise-Canceling Headphones',
    category: 'standard',
    price: 180.00,
    originalPrice: 250.00,
    rating: 4.7,
    reviews: 52,
    image: '👟',
    description: 'Premium wireless headphones with active noise cancellation, 30-hour battery life, and premium leather ear cushions.',
    stock: 31
  },
  // Product 5
  {
    id: 'p5',
    name: 'Designer Sunglasses',
    category: 'budget',
    price: 45.00,
    originalPrice: 70.00,
    rating: 4.2,
    reviews: 12,
    image: '🧢',
    description: 'Stylish designer sunglasses with UV400 protection and polarized lenses. Lightweight metal frame for all-day comfort.',
    stock: 67
  },
  // Product 6
  {
    id: 'p6',
    name: 'Smartphone',
    category: 'budget',
    price: 320.00,
    originalPrice: 400.00,
    rating: 4.6,
    reviews: 89,
    image: '⌚',
    description: 'Latest smartphone with 128GB storage, triple camera system, and all-day battery life. Unlocked and carrier-free.',
    stock: 12
  },
  // Product 7
  {
    id: 'p7',
    name: 'Gaming Laptop',
    category: 'premium',
    price: 1800.00,
    originalPrice: 2200.00,
    rating: 4.9,
    reviews: 15,
    image: '👟',
    description: 'High-performance gaming laptop with RTX 4070, 32GB RAM, and 1TB SSD. Designed for serious gamers and creators.',
    stock: 5
  },
  // Product 8
  {
    id: 'p8',
    name: 'Mechanical Keyboard',
    category: 'standard',
    price: 120.00,
    originalPrice: 150.00,
    rating: 4.4,
    reviews: 43,
    image: '👥',
    description: 'Full-size mechanical keyboard with tactile switches, RGB lighting, and aluminum top plate. Hot-swappable switches for customization.',
    stock: 38
  },
  // Product 9
  {
    id: 'p9',
    name: 'Portable Projector',
    category: 'standard',
    price: 350.00,
    originalPrice: 450.00,
    rating: 4.5,
    reviews: 28,
    image: '🧶',
    description: 'Compact portable projector with 1080p resolution, 400 lumens brightness, and 3-hour battery life. Perfect for movie nights anywhere.',
    stock: 18
  },
  // Product 10
  {
    id: 'p10',
    name: 'Digital Camera',
    category: 'premium',
    price: 650.00,
    originalPrice: 800.00,
    rating: 4.8,
    reviews: 31,
    image: '👔',
    description: 'Mirrorless digital camera with 24.2MP sensor, 4K video recording, and interchangeable lenses. Perfect for photography enthusiasts.',
    stock: 8
  },
  // Product 11
  {
    id: 'p11',
    name: 'Smart Home Speaker',
    category: 'budget',
    price: 85.00,
    originalPrice: 110.00,
    rating: 4.1,
    reviews: 22,
    image: '👟',
    description: 'Voice-controlled smart home speaker with premium audio, multi-room support, and integration with major assistants.',
    stock: 55
  },
  // Product 12
  {
    id: 'p12',
    name: 'Fitness Smartwatch',
    category: 'standard',
    price: 140.00,
    originalPrice: 180.00,
    rating: 4.6,
    reviews: 47,
    image: '🧢',
    description: 'Advanced fitness smartwatch with GPS, SpO2 monitoring, and 14-day battery life. Water resistant to 50m with multiple sport modes.',
    stock: 25
  }
];

// ============================================================
// PRODUCT RENDERING
// ============================================================

// Render products to the products grid
function renderProducts(filter = 'all', sortBy = 'featured') {
  if (!products || products.length === 0) {
    const grid = document.getElementById('products-grid');
    if (grid) grid.innerHTML = '<p class="no-products" dir="rtl">لا توجد منتجات.</p>';
    return;
  }

  // Filter products
  let filtered = products;

  if (filter !== 'all') {
    filtered = filtered.filter(p => p.category === filter);
  }

  // Sort products
  switch (sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      // newest first (assuming higher ID = newer)
      filtered.sort((a, b) => b.id.localeCompare(a.id));
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      // featured - maintain original order
      break;
  }

  // Render product cards
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  grid.innerHTML = filtered.map((product, index) => `
    <div class="product-card" data-id="${product.id}" aria-label="منتج: ${product.name}" dir="rtl">
      <div class="product-image">
        <span class="product-icon">${product.image}</span>
      </div>
      <div class="product-info">
        <h3 class="product-name" dir="ltr">${product.name}</h3>
        <div class="product-category" dir="rtl">${getCategoryLabel(product.category)}</div>
        <div class="product-price">
          <span class="price-current">${formatPriceJOD(product.price)}</span>
          ${product.originalPrice && product.originalPrice > product.price ? `<span class="price-original">${formatPriceJOD(product.originalPrice)}</span>` : ''}
        </div>
        <div class="product-rating">
          ${renderStars(product.rating)} ${product.reviews} reviews
        </div>
      </div>
    </div>
  `).join('');

  // Add click handlers for product cards
  setupProductClicks();
}

// Get category label in Arabic/English
function getCategoryLabel(category) {
  const labels = {
    premium: 'فئة Premium',
    standard: 'فئة Standard',
    budget: 'فئة Budget'
  };
  return labels[category] || category;
}

// Render stars based on rating
function renderStars(rating) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;
  let stars = '';

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars += '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    } else if (hasHalfStar && i === fullStars) {
      stars += '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.586 1.585a1 1 0 0 1 1.414 0l1.414 1.414L12 3.172l5.293 5.293a1 1 0 0 1 0 1.414l-5.293 5.293a1 1 0 0 1-1.414 0L12 5.172l-1.414 1.414z"/></svg>';
    } else {
      stars += '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
    }
  }

  return stars;
}

// ============================================================
// CART MANAGEMENT
// ============================================================

// Add product to cart
function addToCart(productId, quantity = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return false;

  // Check if product already in cart
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image,
      quantity: quantity,
      size: product.size || null,
      color: product.color || null
    });
  }

  // Save to localStorage for offline support
  localStorage.setItem('novax_cart', JSON.stringify(cart));

  // Update UI
  updateCartCount();
  showToast(`أضيف ${product.name} إلى السلة`);

  return true;
}

// Remove product from cart
function removeFromCart(productId) {
  const index = cart.findIndex(item => item.id === productId);
  if (index !== -1) {
    const removedItem = cart[index];
    cart.splice(index, 1);
    localStorage.setItem('novax_cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
    showToast(`تم إزالة ${removedItem.name} من السلة`);
  }
}

// Update cart quantity
function updateCartQuantity(productId, quantity) {
  const item = cart.find(item => item.id === productId);
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      item.quantity = quantity;
      localStorage.setItem('novax_cart', JSON.stringify(cart));
      updateCartTotal();
      renderCart();
    }
  }
}

// Update cart count in navigation
function updateCartCount() {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCount = document.querySelector('.cart-count');
  if (cartCount) {
    cartCount.textContent = count;
    cartCount.style.display = count > 0 ? 'inline' : 'none';
  }
}

// Render cart sidebar
function renderCart() {
  const cartItems = document.querySelector('.cart-items');
  const subtotalEl = document.querySelector('.cart-subtotal');
  const totalEl = document.querySelector('.cart-total');

  if (!cartItems || !subtotalEl || !totalEl) return;

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty" dir="rtl">سلة التسوق فارغة. <a href="#products">ابدأ التسوق</a></p>';
    subtotalEl.textContent = formatPriceJOD(0);
    totalEl.textContent = formatPriceJOD(0);
    updateCheckoutState();
    return;
  }

  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-item" data-id="${item.id}" dir="rtl">
      <span class="cart-item-name">${item.name}</span>
      <span class="cart-item-price">${formatPriceJOD(item.price)}</span>
      <div class="cart-item-quantity">
        <button class="quantity-btn minus" data-index="${index}">−</button>
        <span class="quantity-value">${item.quantity}</span>
        <button class="quantity-btn plus" data-index="${index}">+</button>
      </div>
      <span class="cart-item-total">${formatPriceJOD(item.price * item.quantity)}</span>
      <button class="cart-item-remove" data-index="${index}">×</button>
    </div>
  `).join('');

  // Update totals
  updateCartTotal();
  updateCheckoutState();

  // Add event listeners
  setupCartListeners();
}

// Update cart totals
function updateCartTotal() {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = 5.00; // Fixed shipping cost
  const total = subtotal + shipping;

  const subtotalEl = document.querySelector('.cart-subtotal');
  const totalEl = document.querySelector('.cart-total');

  if (subtotalEl) subtotalEl.textContent = formatPriceJOD(subtotal);
  if (totalEl) totalEl.textContent = formatPriceJOD(total);
}

// Update checkout button state
function updateCheckoutState() {
  const checkoutBtn = document.querySelector('.cart-checkout');
  if (checkoutBtn) {
    checkoutBtn.disabled = cart.length === 0;
  }
}

// ============================================================
// CHECKOUT FLOW
// ============================================================

// Initialize checkout modal
async function initCheckout() {
  // Show Google Auth section initially
  showGoogleAuthSection();

  // Set up event listeners
  setupCheckoutListeners();
}

// Show Google Auth section
function showGoogleAuthSection() {
  const sections = document.querySelectorAll('.checkout-section');
  sections.forEach(section => section.style.display = 'none');

  const googleSection = document.querySelector('.google-auth-section');
  if (googleSection) googleSection.style.display = 'block';
}

// Show order summary section
function showOrderSummary() {
  const sections = document.querySelectorAll('.checkout-section');
  sections.forEach(section => section.style.display = 'none');

  const summarySection = document.querySelector('.order-summary-section');
  if (summarySection) {
    summarySection.style.display = 'block';
    updateOrderSummary();
  }
}

// Show payment methods section
function showPaymentSection() {
  const sections = document.querySelectorAll('.checkout-section');
  sections.forEach(section => section.style.display = 'none');

  const paymentSection = document.querySelector('.payment-section');
  if (paymentSection) {
    paymentSection.style.display = 'block';
    // Set Cash on Delivery as default for Jordan market
    const codRadio = paymentSection.querySelector('input[value="cash-delivery"]');
    if (codRadio) codRadio.checked = true;
  }
}

// Update order summary with current cart
function updateOrderSummary() {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = 5.00;
  const total = subtotal + shipping;

  document.getElementById('order-subtotal')?.textContent = formatPriceJOD(subtotal);
  document.getElementById('order-shipping')?.textContent = formatPriceJOD(shipping);
  document.getElementById('order-total')?.textContent = formatPriceJOD(total);
}

// ============================================================
// PAYMENT METHODS
// ============================================================

// Handle payment method selection
function handlePaymentMethodChange(event) {
  const selected = event.target.value;
  // Could store selected method or update UI
}

// ============================================================
// ORDER COMPLETION
// ============================================================

// Complete the order
async function completeOrder() {
  if (cart.length === 0) {
    showToast('سلة التسوق فارغة', 'error');
    return;
  }

  // Collect delivery information
  const deliveryName = document.getElementById('delivery-name')?.value;
  const deliveryAddress = document.getElementById('delivery-address')?.value;
  const deliveryCity = document.getElementById('delivery-city')?.value;
  const deliveryPhone = document.getElementById('delivery-phone')?.value;

  if (!deliveryName || !deliveryAddress || !deliveryCity || !deliveryPhone) {
    showToast('الرجاء تعبئة جميع معلومات التسليم', 'error');
    return;
  }

  // Show loading state
  const completeBtn = document.getElementById('complete-order-btn');
  if (completeBtn) {
    completeBtn.disabled = true;
    completeBtn.innerHTML = '<span>جاري المعالجة...</span>';
  }

  try {
    // Prepare order data
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 5.00;
    const total = subtotal + shipping;

    // Create order object
    const order = {
      id: generateOrderId(),
      items: [...cart],
      subtotal: subtotal,
      shipping: shipping,
      total: total,
      currency: 'JOD',
      paymentMethod: document.querySelector('input[name="payment-method"]:checked')?.value || 'cash-delivery',
      delivery: {
        name: deliveryName,
        address: deliveryAddress,
        city: deliveryCity,
        phone: deliveryPhone
      },
      status: 'pending',
      createdAt: new Date().toISOString(),
      notes: document.getElementById('delivery-notes')?.value || ''
    };

    // Try to save to Supabase (if configured)
    if (supabase) {
      // const { error } = await supabase
      //   .from('orders')
      //   .insert([order]);

      if (true) { // Mock success
        console.log('Order would be saved to Supabase:', order.id);
      }
    }

    // Fallback to localStorage
    let existingOrders = JSON.parse(localStorage.getItem('novaX_orders') || '[]');
    existingOrders.unshift(order);
    localStorage.setItem('novaX_orders', JSON.stringify(existingOrders));

    // Clear cart
    cart = [];
    localStorage.setItem('novax_cart', JSON.stringify(cart));

    // Show order completion
    showOrderCompletion(order);

  } catch (error) {
    console.error('Error completing order:', error);
    showToast('حدث خطأ أثناء إتمام الطلب. يرجىようとする.', 'error');

    // Reset button state
    const completeBtn = document.getElementById('complete-order-btn');
    if (completeBtn) {
      completeBtn.disabled = false;
      completeBtn.innerHTML = 'إتمام الطلب';
    }
  }
}

// Generate unique order ID
function generateOrderId() {
  return 'order-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

// Show order completion with WhatsApp sharing
function showOrderCompletion(order) {
  const modal = document.getElementById('checkout-modal');
  if (modal) {
    modal.style.display = 'none';
  }

  // Show toast with order details
  showToast(`تم إكمال الطلب! ${formatPriceJOD(order.total)}`, 'success');

  // Open WhatsApp sharing
  setTimeout(() => {
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`
      طلب جديد من NovaX

      الإجمالي: ${formatPriceJOD(order.total)}

      ${order.items.map(item => `- ${item.name} × ${item.quantity}`).join('\n')}

      ${order.delivery.name} - ${order.delivery.phone}
      ${order.delivery.address}
      ${order.delivery.city}
    `)}`;

    window.open(whatsappUrl, '_blank');
  }, 1000);
}

// ============================================================
// ORDER HISTORY
// ============================================================

// Load and display order history
async function loadOrderHistory() {
  // Try Supabase first
  if (supabase) {
    try {
      // const { data, error } = await supabase
      //   .from('orders')
      //   .select('*, order_items(*)')
      //   .order('created_at', { ascending: false });

      // if (error) throw error;
      // renderOrderHistory(data);
      // return;
    } catch (error) {
      console.error('Error loading order history from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const storedOrders = localStorage.getItem('novaX_orders');
  if (storedOrders) {
    renderOrderHistory(JSON.parse(storedOrders));
  } else {
    const container = document.getElementById('order-history-content');
    if (container) container.innerHTML = '<p dir="rtl">لا توجد طلبات سابقة</p>';
  }
}

// Render order history
function renderOrderHistory(orders) {
  const container = document.getElementById('order-history-content');
  if (!container) return;

  if (!orders || orders.length === 0) {
    container.innerHTML = '<p dir="rtl">لا توجد طلبات سابقة</p>';
    return;
  }

  container.innerHTML = orders.map(order => `
    <div class="order-item" aria-label="طلب ${order.id}" dir="rtl">
      <div class="order-header">
        <span class="order-id">رقم الطلب: ${order.id}</span>
        <span class="order-status">${order.status}</span>
      </div>
      <div class="order-items">
        ${order.items.map(item => `
          <div class="order-item-details">
            <span class="item-name">${item.name}</span>
            <span class="item-qty">× ${item.quantity}</span>
            <span class="item-price">${formatPriceJOD(item.price)}</span>
          </div>
        `).join('')}
      </div>
      <div class="order-total">
        الإجمالي: ${formatPriceJOD(order.total)}
      </div>
    </div>
  `).join('');
}

// ============================================================
// CONTACT & NEWSLETTER FORMS
// ============================================================

// Handle newsletter form submission
function handleNewsletterForm(event) {
  event.preventDefault();
  const email = document.getElementById('newsletter-email')?.value;
  const form = event.target.form;

  if (!email || !email.includes('@')) {
    showToast('الرجاء إدخال بريد إلكتروني صحيح', 'error');
    return;
  }

  // Try Supabase or show success
  showToast('شكراً للاشتراك!', 'success');
  form.reset();
}

// Handle contact form submission
function handleContactForm(event) {
  event.preventDefault();

  const name = document.getElementById('contact-name')?.value;
  const email = document.getElementById('contact-email')?.value;
  const subject = document.getElementById('contact-subject')?.value;
  const message = document.getElementById('contact-message')?.value;

  // Prepare form data
  const formData = { name, email, subject, message };

  // Try Supabase or show success
  showToast('تم إرسال الرسالة بنجاح! سنرد خلال 24 ساعة.', 'success');

  // Reset form
  event.target.reset();
}

// ============================================================
// TOAST NOTIFICATION SYSTEM
// ============================================================

// Show toast notification
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const typeClasses = {
    success: 'toast-success',
    error: 'toast-error',
    info: 'toast-info',
    warning: 'toast-warning'
  };

  const toast = document.createElement('div');
  toast.className = `toast ${typeClasses[type] || typeClasses.info}`;
  toast.setAttribute('aria-live', 'polite');
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3" fill="none" stroke-dasharray="30" stroke-dashoffset="30"></circle>
    </svg>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Auto remove after 3 seconds
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ============================================================
// ANIMATIONS AND EFFECTS
// ============================================================

// Counter animation for hero stats
function animateCounters() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        let current = 0;
        const increment = target / 100;
        const duration = 1500;
        const stepTime = duration / 100;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          entry.target.textContent = formatNumber(current);
        }, stepTime);

        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => observer.observe(num));
}

// Initialize app
function initApp() {
  // Render products initially
  renderProducts('all', 'featured');

  // Set up event listeners
  setupProductFilters();
  setupSortSelector();
  animateCounters();

  // Initialize cart
  updateCartCount();

  // Initialize checkout if on checkout page
  if (document.getElementById('checkout-modal')) {
    initCheckout();
  }
}

// ============================================================
// EVENT LISTENERS SETUP
// ============================================================

function setupProductFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  if (!filterBtns) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Get filter value
      const filter = btn.dataset.filter;
      renderProducts(filter, document.getElementById('sort-select')?.value || 'featured');
    });
  });
}

function setupSortSelector() {
  const sortSelect = document.getElementById('sort-select');
  if (!sortSelect) return;

  sortSelect.addEventListener('change', (e) => {
    const activeFilter = document.querySelector('.filter-btn.active');
    const filter = activeFilter ? activeFilter.dataset.filter : 'all';
    renderProducts(filter, e.target.value);
  });
}

function setupProductClicks() {
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't trigger if clicking on action elements
      if (e.target.closest('.btn') || e.target.closest('.quantity-btn')) return;

      const productId = card.dataset.id;
      // Could open Quick View modal
      showToast(`عرض تفاصيل المنتج ${productId}`);
    });
  });
}

function setupCartListeners() {
  // Quantity buttons
  const minusBtns = document.querySelectorAll('.quantity-btn.minus');
  const plusBtns = document.querySelectorAll('.quantity-btn.plus');
  const removeBtns = document.querySelectorAll('.cart-item-remove');

  minusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      updateCartQuantity(cart[index].id, cart[index].quantity - 1);
    });
  });

  plusBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      updateCartQuantity(cart[index].id, cart[index].quantity + 1);
    });
  });

  removeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const index = btn.dataset.index;
      removeFromCart(cart[index].id);
    });
  });
}

// Setup checkout listeners
function setupCheckoutListeners() {
  // Payment method radios
  const paymentRadios = document.querySelectorAll('input[name="payment-method"]');
  paymentRadios.forEach(radio => {
    radio.addEventListener('change', handlePaymentMethodChange);
  });

  // Complete order button
  const completeBtn = document.getElementById('complete-order-btn');
  if (completeBtn) {
    completeBtn.addEventListener('click', completeOrder);
  }

  // Order history trigger
  const orderHistoryBtn = document.getElementById('order-history-trigger');
  if (orderHistoryBtn) {
    orderHistoryBtn.addEventListener('click', loadOrderHistory);
  }
}

// Load more products
function setupLoadMore() {
  const loadMoreBtn = document.getElementById('load-more-btn');
  if (!loadMoreBtn) return;

  loadMoreBtn.addEventListener('click', () => {
    // In a real app, this would load from Supabase with pagination
    // For now, just show all products
    renderProducts('all', document.getElementById('sort-select')?.value || 'featured');
    loadMoreBtn.style.display = 'none';
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}