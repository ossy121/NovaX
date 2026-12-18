// NovaX Admin Dashboard JavaScript
console.log('NovaX Admin Dashboard initialized!');

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const addModal = document.getElementById('add-modal');
const addProductBtn = document.getElementById('add-product-btn');
const cancelBtn = document.getElementById('cancel-btn');
const productForm = document.getElementById('product-form');
const loader = document.getElementById('loader');
const authModal = document.getElementById('auth-modal');
const authForm = document.getElementById('auth-form');
const authClose = document.querySelector('#auth-modal .checkout-close');

// Authentication
const ADMIN_AUTH_KEY = 'novaX_admin_authenticated';

// Admin Products (from localStorage or default products)
let adminProducts = JSON.parse(localStorage.getItem('novaX_products')) || [];

// Default products if empty (JD prices, no badge property)
const defaultProducts = [
    { id: 1, name: "NovaX Silk Blend Blazer", category: "premium", price: 262.49, originalPrice: 322.49, rating: 4.9, reviews: 847, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Silk Blazer</text></svg>", description: "Luxury silk-blend tailored blazer with hand-stitched lapels. Perfect for boardroom to evening elegance.", stock: true },
    { id: 2, name: "NovaX Cashmere Turtleneck", category: "premium", price: 217.49, originalPrice: 269.99, rating: 4.8, reviews: 632, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Cashmere Turtleneck</text></svg>", description: "100% Mongolian cashmere, incredibly soft with a refined drape. A timeless wardrobe essential.", stock: true },
    { id: 3, name: "NovaX Italian Leather Jacket", category: "premium", price: 449.99, originalPrice: 562.49, rating: 4.9, reviews: 421, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Leather Jacket</text></svg>", description: "Handcrafted from full-grain Italian lambskin. Ages beautifully, develops unique patina over time.", stock: true },
    { id: 4, name: "NovaX Organic Cotton Dress Shirt", category: "standard", price: 67.49, originalPrice: 89.99, rating: 4.7, reviews: 563, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Dress Shirt</text></svg>", description: "Breathable GOTS-certified organic cotton with mother-of-pearl buttons. Tailored fit, wrinkle-resistant.", stock: true },
    { id: 5, name: "NovaX Merino Wool Sweater", category: "standard", price: 112.49, originalPrice: 142.49, rating: 4.8, reviews: 445, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Merino Wool</text></svg>", description: "Fine 18.5 micron merino wool, temperature-regulating and odor-resistant. Machine washable.", stock: true },
    { id: 6, name: "NovaX Linen Summer Trousers", category: "standard", price: 89.99, originalPrice: 112.49, rating: 4.6, reviews: 334, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Linen Trousers</text></svg>", description: "European flax linen with a relaxed straight leg. Naturally cooling, gets softer with every wash.", stock: true },
    { id: 7, name: "NovaX Cotton Poplin Oxford Shirt", category: "budget", price: 44.99, originalPrice: 59.99, rating: 4.5, reviews: 789, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Oxford Shirt</text></svg>", description: "Classic Oxford cloth in 100% cotton. Versatile button-down collar, perfect for layering or solo wear.", stock: true },
    { id: 8, name: "NovaX Essential Crew Tee", category: "budget", price: 26.24, originalPrice: 33.74, rating: 4.7, reviews: 1245, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Crew Tee</text></svg>", description: "Heavyweight 220gsm organic cotton. Pre-shrunk, side-seamed construction, perfect fit guaranteed.", stock: true },
    { id: 9, name: "NovaX Stretch Chino Pants", category: "standard", price: 59.99, originalPrice: 74.99, rating: 4.6, reviews: 567, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Chino Pants</text></svg>", description: "98% cotton, 2% elastane for comfort stretch. Tapered fit, hidden waistband flex, multiple colors.", stock: true },
    { id: 10, name: "NovaX Wool Blend Overcoat", category: "premium", price: 337.49, originalPrice: 412.49, rating: 4.9, reviews: 298, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Wool Overcoat</text></svg>", description: "70% wool, 30% polyester blend with silk lining. Timeless silhouette, peak lapels, functional cuffs.", stock: true },
    { id: 11, name: "NovaX Silk Pocket Square Set", category: "budget", price: 37.49, originalPrice: 52.49, rating: 4.8, reviews: 234, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Silk Set</text></svg>", description: "Set of 3 hand-rolled Italian silk squares. Classic patterns: paisley, polka dot, geometric.", stock: true },
    { id: 12, name: "NovaX Leather Belt Collection", category: "standard", price: 52.49, originalPrice: 67.49, rating: 4.7, reviews: 456, image: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'><rect width='400' height='300' fill='#1a1714'/><text x='200' y='150' text-anchor='middle' fill='#6b5e54' font-size='24' font-family='DM Sans'>NovaX</text><text x='200' y='180' text-anchor='middle' fill='#6b5e54' font-size='16' font-family='DM Sans'>Leather Belt</text></svg>", description: "Full-grain Italian leather with brushed brass buckle. Reversible black/brown, 5-hole adjustment.", stock: true }
];

// ============================================
// SUPABASE AUTHENTICATION
// ============================================
// Two authorized admin accounts for NovaX Jordan marketplace
// These emails must be configured in Supabase Auth dashboard
const AUTHORIZED_ADMIN_EMAILS = [
  'admin1@novax.store',
  'admin2@novax.store'
];

// Supabase client initialized from script.js
let supabase = window.supabase || null;

// Check if current user is an authorized admin
async function checkAdminAuth() {
  if (!supabase) return false;

  const { data: { user} } = await supabase.auth.getUser();
  if (!user) return false;

  // Get user's email and check against authorized list
  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('is_active')
    .eq('user_id', user.id)
    .single();

  return profile && profile.is_active === true;
}

// Show authentication modal with Supabase sign-in
function showAuthModal() {
  if (!document.getElementById('auth-modal')) {
    const modal = document.createElement('div');
    modal.id = 'auth-modal';
    modal.className = 'checkout-modal';
    modal.innerHTML = `
      <div class="checkout-backdrop" aria-hidden="true"></div>
      <div class="checkout-panel">
        <header class="checkout-header">
          <h2>Admin Login</h2>
          <button class="checkout-close" aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </header>
        <div class="checkout-content">
          <form id="auth-form" class="auth-form">
            <div class="form-group">
              <label for="auth-email">Email</label>
              <input type="email" id="auth-email" required placeholder="admin@novax.store">
            </div>
            <div class="form-group">
              <label for="auth-password">Password</label>
              <input type="password" id="auth-password" required placeholder="Enter password">
            </div>
            <button type="submit" class="btn btn-primary btn-large">
              <span>Access Admin Dashboard</span>
            </button>
          </form>
          <p class="auth-note">Use one of the two authorized admin accounts</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('.checkout-close').addEventListener('click', () => {
      modal.classList.remove('open');
      setTimeout(() => modal.remove(), 300);
    });
    modal.querySelector('.checkout-backdrop').addEventListener('click', () => {
      modal.classList.remove('open');
      setTimeout(() => modal.remove(), 300);
    });

    document.getElementById('auth-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('auth-email').value;
      const password = document.getElementById('auth-password').value;

      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) {
          showToast('Invalid credentials', 'error');
          return;
        }

        // Check if user is one of the two authorized admins
        const userEmail = data.user.email;
        if (!AUTHORIZED_ADMIN_EMAILS.includes(userEmail)) {
          await supabase.auth.signOut();
          showToast('Access denied - not an authorized admin', 'error');
          return;
        }

        // Mark as authenticated in localStorage (lightweight, not for authorization)
        localStorage.setItem(ADMIN_AUTH_KEY, 'true');

        // Ensure admin profile exists
        await supabase
          .from('admin_profiles')
          .upsert({
            user_id: data.user.id,
            email: userEmail,
            is_active: true
          });

        modal.classList.remove('open');
        setTimeout(() => {
          modal.remove();
          document.location.reload();
        }, 300);
      } catch (err) {
        console.error('Auth error:', err);
        showToast('Authentication failed', 'error');
      }
    });
  }

  authModal.classList.add('open');
  document.body.classList.add('checkout-open');
  document.body.style.top = `-${window.scrollY}px`;
}

// Logout function
function logoutAdmin() {
  return supabase.auth.signOut().then(() => {
    localStorage.removeItem(ADMIN_AUTH_KEY);
    adminProducts = [];
    localStorage.removeItem('novaX_products');
    // Reset UI to unauthenticated state
    if (authModal) {
      authModal.classList.remove('open');
      document.body.classList.remove('checkout-open');
      document.body.style.top = '';
    }
    // Reload page to show auth modal
    setTimeout(() => {
      document.location.reload();
    }, 500);
  });
}

// Initialize auth state on load
async function initAuth() {
  // Check if user is already signed in via Supabase
  const { data: { user} } = await supabase.auth.getUser();
  if (user) {
    const isAuthorized = await checkAdminAuth();
    if (isAuthorized) {
      // User is authenticated, proceed without showing modal
      if (authModal) authModal.classList.remove('open');
      document.body.classList.remove('checkout-open');
      document.body.style.top = '';
      return true;
    }
  }
  // Show auth modal if not authenticated
  showAuthModal();
  return false;
}

// Sync products to main site
function syncProductsToMainSite() {
    const currentProducts = JSON.parse(localStorage.getItem('novaX_products')) || [];
    if (JSON.stringify(currentProducts) !== JSON.stringify(adminProducts)) {
        localStorage.setItem('novaX_products', JSON.stringify(adminProducts));
        console.log('Products synced to main site');
    }
}

// ============================================
// LOADER
// ============================================
function initLoader() {
    setTimeout(() => {
        if (loader) {
            loader.classList.add('hidden');
        }
        document.body.classList.add('loaded');
    }, 1500);
}

// Render Products
function renderProducts() {
    productsGrid.innerHTML = adminProducts.map(product => `
        <div class="product-card" data-id="${product.id}" dir="rtl">
            <div class="product-image">
            </div>
            <div class="product-info" dir="ltr">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">${product.price.toFixed(3)} د.أ</p>
                <div class="product-actions">
                    <button class="btn-edit" style="padding: var(--space-1); background: var(--color-primary-light); color: var(--color-primary); border: none; border-radius: var(--radius-sm); cursor: pointer;">Edit</button>
                    <button class="btn-delete" style="padding: var(--space-1); background: var(--color-error-light); color: var(--color-error); border: none; border-radius: var(--radius-sm); cursor: pointer;">Delete</button>
                </div>
            </div>
        </div>
    `).join('');

    // Add event listeners to edit buttons
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.closest('.product-card').dataset.id);
            openEditModal(id);
        });
    });

    // Add event listeners to delete buttons
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.closest('.product-card').dataset.id);
            deleteProduct(id);
        });
    });
}

// Open Add Modal
function openAddModal() {
    addModal.classList.add('active');
    productForm.reset();
    productForm.id = 'add-product-form';
}

// Close Add Modal
function closeAddModal() {
    addModal.classList.remove('active');
}

// Handle Add Product
function handleAddProduct(e) {
    e.preventDefault();

    const id = Date.now();
    const newProduct = {
        id,
        name: document.getElementById('product-name').value,
        category: document.getElementById('product-category').value,
        price: parseFloat(document.getElementById('product-price').value),
        rating: parseFloat(document.getElementById('product-rating').value),
        description: document.getElementById('product-description').value,
        image: document.getElementById('product-image').value || 'https://via.placeholder.com/400',
        stock: document.getElementById('product-stock').value === 'true'
    };

    adminProducts.push(newProduct);
    localStorage.setItem('novaX_products', JSON.stringify(adminProducts));
    renderProducts();
    closeAddModal();

    // Show success message
    showToast('Product added successfully!', 'success');
}

// Open Edit Modal
function openEditModal(id) {
    const product = adminProducts.find(p => p.id === id);
    if (!product) return;

    // Update form with product data
    productForm.id = `edit-product-form-${id}`;
    document.getElementById('modal-title').textContent = 'Edit Product';
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-rating').value = product.rating;
    document.getElementById('product-description').value = product.description;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-stock').value = product.stock ? 'true' : 'false';

    // Change submit handler
    productForm.onsubmit = (e) => handleEditProduct(e, id);

    addModal.classList.add('active');
}

// Handle Edit Product
function handleEditProduct(e, id) {
    e.preventDefault();

    const index = adminProducts.findIndex(p => p.id === id);
    if (index === -1) return;

    adminProducts[index] = {
        id,
        name: document.getElementById('product-name').value,
        category: document.getElementById('product-category').value,
        price: parseFloat(document.getElementById('product-price').value),
        rating: parseFloat(document.getElementById('product-rating').value),
        description: document.getElementById('product-description').value,
        image: document.getElementById('product-image').value || 'https://via.placeholder.com/400',
        stock: document.getElementById('product-stock').value === 'true'
    };

    localStorage.setItem('novaX_products', JSON.stringify(adminProducts));
    renderProducts();
    closeAddModal();

    // Reset form handler
    productForm.onsubmit = handleAddProduct;

    // Show success message
    showToast('Product updated successfully!', 'success');
}

// Delete Product
function deleteProduct(id) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    adminProducts = adminProducts.filter(p => p.id !== id);
    localStorage.setItem('novaX_products', JSON.stringify(adminProducts));
    renderProducts();
    showToast('Product deleted successfully!', 'success');
}

// Toast Notification
function showToast(message, type) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed;
        bottom: var(--space-6);
        right: var(--space-6);
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: var(--space-3) var(--space-6);
        border-radius: var(--radius-md);
        box-shadow: var(--shadow-lg);
        z-index: var(--z-toast);
        animation: slideUp 0.3s ease-in-out;
        font-family: var(--font-display);
        font-weight: 500;
    `;
    toast.textContent = message;

    document.body.appendChild(toast);

    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initLoader();

    // Check admin authentication
    if (!checkAdminAuth()) {
        showAuthModal();
        return;
    }

    // Initialize products from localStorage or defaults
    if (adminProducts.length === 0) {
        adminProducts = [...defaultProducts];
        localStorage.setItem('novaX_products', JSON.stringify(adminProducts));
    }

    // Sync products to main site if needed (ensure same format)
    syncProductsToMainSite();

    renderProducts();

    // Event Listeners
    addProductBtn.addEventListener('click', openAddModal);
    cancelBtn.addEventListener('click', closeAddModal);
    addModal.addEventListener('click', (e) => {
        if (e.target === addModal) closeAddModal();
    });
    productForm.addEventListener('submit', handleAddProduct);

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && addModal.classList.contains('active')) {
            closeAddModal();
        }
    });

    // Ensure admin dashboard stays initialized
    document.getElementById('add-product-btn')?.addEventListener('click', () => {
        // Verify authentication is still active
        if (!checkAdminAuth()) {
            showAuthModal();
        }
    });
});