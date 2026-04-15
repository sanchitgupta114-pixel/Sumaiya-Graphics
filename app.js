/* ========================
   SUMAIYA GRAPHICS - APP.JS
   ======================== */

// ===== PRODUCT DATA =====
const PRODUCTS = [
  { id: 1, name: "Premium Visiting Card", category: "business", emoji: "🪪", color: "#E53935", badge: "Best Seller", userPrice: 250, agentPrice: 180, desc: "High-quality 350 GSM matte/glossy finish visiting cards with vibrant color printing. Perfect for business professionals.", tags: ["UV coating", "Both sides", "Fast delivery"] },
  { id: 2, name: "School ID Card", category: "school", emoji: "🎓", color: "#00AEEF", badge: "Popular", userPrice: 12, agentPrice: 8, desc: "Durable PVC school ID cards with photo printing, school logo, and barcode. Available in standard CR80 size.", tags: ["PVC card", "Photo print", "Barcode"] },
  { id: 3, name: "A4 Poster", category: "marketing", emoji: "🖼️", color: "#EC008C", badge: "New", userPrice: 30, agentPrice: 20, desc: "Full-color A4 poster printing on 130 GSM art paper. Ideal for promotions, events, and announcements.", tags: ["Full color", "Art paper", "Any design"] },
  { id: 4, name: "Roll-Up Banner", category: "marketing", emoji: "🚩", color: "#FFD100", badge: "Hot", userPrice: 899, agentPrice: 650, desc: "6ft retractable roll-up banner with aluminum stand. High-res digital print on premium vinyl. Ready to use.", tags: ["6ft height", "With stand", "Carry bag"] },
  { id: 5, name: "A5 Flyer / Pamphlet", category: "marketing", emoji: "📃", color: "#4CAF50", badge: "", userPrice: 8, agentPrice: 5, desc: "Eye-catching A5 flyers printed on 130 GSM art paper. Single or double-sided printing available.", tags: ["Both sides", "130 GSM", "Bulk discount"] },
  { id: 6, name: "Wedding Invitation", category: "event", emoji: "💌", color: "#9C27B0", badge: "Premium", userPrice: 25, agentPrice: 18, desc: "Elegant wedding invitations on 300 GSM premium paper with gold/silver foil options. Customizable design.", tags: ["Foil options", "300 GSM", "Custom design"] },
  { id: 7, name: "Company Letterhead", category: "business", emoji: "📄", color: "#FF5722", badge: "", userPrice: 4, agentPrice: 2.5, desc: "Professional A4 letterheads on 90 GSM premium bond paper with your company branding.", tags: ["90 GSM", "A4 size", "Professional"] },
  { id: 8, name: "Custom Tote Bag", category: "packaging", emoji: "👜", color: "#795548", badge: "Trending", userPrice: 180, agentPrice: 130, desc: "Eco-friendly canvas tote bags with custom logo or design. Single/double-sided printing available.", tags: ["Eco-friendly", "Canvas", "Custom logo"] },
  { id: 9, name: "Product Label Sticker", category: "packaging", emoji: "🏷️", color: "#607D8B", badge: "", userPrice: 3, agentPrice: 1.8, desc: "Custom product labels on premium sticker paper. Waterproof and UV-resistant. Any shape, any size.", tags: ["Waterproof", "Any shape", "UV resistant"] },
  { id: 10, name: "School Notebook", category: "school", emoji: "📓", color: "#00BCD4", badge: "Bulk Deal", userPrice: 45, agentPrice: 32, desc: "Custom school notebooks with branded cover, 100 pages, ruled/unruled options. Perfect for bulk school orders.", tags: ["100 pages", "Custom cover", "Bulk pricing"] },
  { id: 11, name: "Event Backdrop Banner", category: "event", emoji: "🎪", color: "#E91E63", badge: "Large Format", userPrice: 1200, agentPrice: 900, desc: "Massive 8×4ft event backdrop for weddings, birthdays, and corporate events. Vibrant full-color printing.", tags: ["8×4ft", "Flex print", "Grommets"] },
  { id: 12, name: "Business Envelope", category: "business", emoji: "✉️", color: "#3F51B5", badge: "", userPrice: 6, agentPrice: 4, desc: "Branded A4/DL business envelopes with company logo and address. Premium 90 GSM paper.", tags: ["DL size", "Logo print", "90 GSM"] },
];

// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('sgCart') || '[]');
let currentProduct = null;
let currentQty = 1;
let testimonialIndex = 0;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 2000);

  renderFeaturedProducts();
  renderAllProducts();
  setupTestimonials();
  updateCartBadges();
  updateCartPage();
  updateCheckoutPage();
  showPage('home');
});

// ===== PAGE NAVIGATION =====
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  if (page) { page.classList.add('active'); window.scrollTo({ top: 0, behavior: 'smooth' }); }

  // Update bottom nav
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navMap = { home: 'nav-home', products: 'nav-products', cart: 'nav-cart', tracking: 'nav-tracking', dashboard: 'nav-dashboard' };
  if (navMap[pageId]) document.getElementById(navMap[pageId])?.classList.add('active');

  if (pageId === 'cart') updateCartPage();
  if (pageId === 'checkout') updateCheckoutPage();
  if (pageId === 'products') renderAllProducts();
}

// ===== CATEGORY PAGE =====
const CAT_INFO = {
  school: { title: '🏫 School Printing', desc: 'Everything schools need — ID cards, notebooks, and more' },
  business: { title: '💼 Business Printing', desc: 'Professional prints for your business needs' },
  marketing: { title: '📢 Marketing Materials', desc: 'Posters, banners, flyers to grow your brand' },
  event: { title: '🎉 Event Printing', desc: 'Make your events unforgettable with premium prints' },
  packaging: { title: '📦 Packaging', desc: 'Custom packaging solutions for your products' },
};

function showCategory(cat) {
  const info = CAT_INFO[cat] || { title: cat, desc: '' };
  document.getElementById('catPageTitle').textContent = info.title;
  document.getElementById('catPageDesc').textContent = info.desc;

  const products = PRODUCTS.filter(p => p.category === cat);
  const grid = document.getElementById('categoryProductGrid');
  grid.innerHTML = '';
  products.forEach(p => grid.appendChild(createProductCard(p)));
  showPage('category');
}

// ===== RENDER PRODUCTS =====
function createProductCard(p) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <div class="product-img" style="background:${p.color}22;">
      <span style="font-size:60px">${p.emoji}</span>
      ${p.badge ? `<div class="product-img-tag">${p.badge}</div>` : ''}
    </div>
    <div class="product-body">
      <h3>${p.name}</h3>
      <p>${p.desc.substring(0, 60)}...</p>
      <div class="product-prices">
        <span class="price-user">₹${p.userPrice}</span>
        <span class="price-agent">Agent: ₹${p.agentPrice}</span>
      </div>
      <button class="btn-primary" onclick="event.stopPropagation();viewProduct(${p.id})">View Details</button>
    </div>
  `;
  card.addEventListener('click', () => viewProduct(p.id));
  return card;
}

function renderFeaturedProducts() {
  const grid = document.getElementById('featuredProducts');
  if (!grid) return;
  grid.innerHTML = '';
  PRODUCTS.slice(0, 4).forEach(p => grid.appendChild(createProductCard(p)));
}

function renderAllProducts(filtered) {
  const grid = document.getElementById('allProductsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const list = filtered !== undefined ? filtered : PRODUCTS;
  if (list.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:40px;color:#888">No products found.</div>';
    return;
  }
  list.forEach(p => grid.appendChild(createProductCard(p)));
}

// ===== PRODUCT DETAIL =====
function viewProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProduct = p;
  currentQty = 1;

  document.getElementById('mainProductImg').innerHTML = `<span style="font-size:100px">${p.emoji}</span>`;
  document.getElementById('thumbRow').innerHTML = [p.emoji, '🖼️', '📋', '🎨'].map((e, i) =>
    `<div class="thumb ${i === 0 ? 'active' : ''}" onclick="selectThumb(this,'${e}')">${e}</div>`
  ).join('');
  document.getElementById('productBadge').textContent = CAT_INFO[p.category]?.title || p.category;
  document.getElementById('detailName').textContent = p.name;
  document.getElementById('detailDesc').textContent = p.desc;
  document.getElementById('detailUserPrice').textContent = `₹${p.userPrice}`;
  document.getElementById('detailAgentPrice').textContent = `₹${p.agentPrice}`;
  document.getElementById('qtyDisplay').textContent = 1;
  updateCalc();
  showPage('product-detail');
}

function selectThumb(el, emoji) {
  document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('mainProductImg').innerHTML = `<span style="font-size:100px">${emoji}</span>`;
}

function changeQty(delta) {
  currentQty = Math.max(1, currentQty + delta);
  document.getElementById('qtyDisplay').textContent = currentQty;
  updateCalc();
}

function updateCalc() {
  if (!currentProduct) return;
  const sub = currentProduct.userPrice * currentQty;
  const gst = Math.round(sub * 0.18);
  const total = sub + gst;
  document.getElementById('subtotalDisplay').textContent = `₹${sub}`;
  document.getElementById('gstDisplay').textContent = `₹${gst}`;
  document.getElementById('totalDisplay').textContent = `₹${total}`;
}

function handleFileUpload(input) {
  if (input.files[0]) {
    document.getElementById('uploadLabel').textContent = `✅ ${input.files[0].name}`;
  }
}

// ===== CART =====
function addToCart() {
  if (!currentProduct) return;
  const existing = cart.find(i => i.id === currentProduct.id);
  if (existing) {
    existing.qty += currentQty;
  } else {
    cart.push({ ...currentProduct, qty: currentQty });
  }
  saveCart();
  showToast(`✅ ${currentProduct.name} added to cart!`);
}

function buyNow() {
  addToCart();
  showPage('cart');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartPage();
  updateCheckoutPage();
  showToast('🗑️ Item removed from cart');
}

function saveCart() {
  localStorage.setItem('sgCart', JSON.stringify(cart));
  updateCartBadges();
  updateCartPage();
}

function updateCartBadges() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  ['cartBadge', 'cartBadgeMob', 'cartBadgeMob2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = total;
  });
}

function updateCartPage() {
  const list = document.getElementById('cartItemsList');
  if (!list) return;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="empty-cart">
        <div class="empty-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Browse our products and add items to your cart</p>
        <button class="btn-primary" onclick="showPage('products')">Shop Now</button>
      </div>`;
    const summary = document.getElementById('cartSummaryBox');
    if (summary) summary.style.display = 'none';
    return;
  }

  const summary = document.getElementById('cartSummaryBox');
  if (summary) summary.style.display = 'block';

  list.innerHTML = cart.map(item => {
    const sub = item.userPrice * item.qty;
    return `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>₹${item.userPrice} × ${item.qty}</p>
        </div>
        <div class="cart-item-price">₹${sub}</div>
        <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
      </div>`;
  }).join('');

  const { subtotal, gst, total } = getCartTotals();
  document.getElementById('sumSubtotal').textContent = `₹${subtotal}`;
  document.getElementById('sumGST').textContent = `₹${gst}`;
  document.getElementById('sumTotal').textContent = `₹${total + 50}`;
}

function getCartTotals() {
  const subtotal = cart.reduce((s, i) => s + i.userPrice * i.qty, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;
  return { subtotal, gst, total };
}

function updateCheckoutPage() {
  const items = document.getElementById('checkoutItems');
  if (!items) return;
  items.innerHTML = cart.map(i => `
    <div class="co-item">
      <span>${i.emoji} ${i.name} ×${i.qty}</span>
      <span>₹${i.userPrice * i.qty}</span>
    </div>`).join('');
  const { subtotal, gst, total } = getCartTotals();
  const coSubtotal = document.getElementById('coSubtotal');
  const coGST = document.getElementById('coGST');
  const coTotal = document.getElementById('coTotal');
  if (coSubtotal) coSubtotal.textContent = `₹${subtotal}`;
  if (coGST) coGST.textContent = `₹${gst}`;
  if (coTotal) coTotal.textContent = `₹${total + 50}`;
}

// ===== ORDER PLACEMENT =====
let orderCounter = 1043;
function placeOrder() {
  if (cart.length === 0) { showToast('⚠️ Cart is empty!'); return; }
  const orderId = '#SG' + orderCounter++;
  document.getElementById('successOrderId').textContent = orderId;
  cart = [];
  saveCart();
  showPage('order-success');
}

// ===== TRACKING =====
function trackOrder() {
  const input = document.getElementById('trackingInput').value.trim();
  if (!input) { showToast('⚠️ Please enter an order ID'); return; }
  document.getElementById('trackedOrderId').textContent = input.toUpperCase();
  document.getElementById('trackingProduct').textContent = 'Visiting Cards × 500 — ₹590';
  document.getElementById('trackingResult').style.display = 'block';
  showToast('📦 Tracking info loaded!');
}

// ===== FILTERS =====
function applyFilters() {
  const cat = document.getElementById('filterCategory')?.value || '';
  const maxPrice = parseInt(document.getElementById('filterPrice')?.value || 5000);
  const search = (document.getElementById('productSearch')?.value || '').toLowerCase();

  const filtered = PRODUCTS.filter(p => {
    const matchCat = !cat || p.category === cat;
    const matchPrice = p.userPrice <= maxPrice;
    const matchSearch = !search || p.name.toLowerCase().includes(search) || p.desc.toLowerCase().includes(search);
    return matchCat && matchPrice && matchSearch;
  });
  renderAllProducts(filtered);
}

function updatePriceLabel(val) {
  const el = document.getElementById('priceLabel');
  if (el) el.textContent = `₹${val}`;
}

function resetFilters() {
  const filterCategory = document.getElementById('filterCategory');
  const filterPrice = document.getElementById('filterPrice');
  if (filterCategory) filterCategory.value = '';
  if (filterPrice) filterPrice.value = 5000;
  updatePriceLabel(5000);
  const productSearch = document.getElementById('productSearch');
  if (productSearch) productSearch.value = '';
  renderAllProducts();
}

function toggleFilters() {
  document.getElementById('filtersSidebar')?.classList.toggle('show');
}

// ===== SEARCH =====
function doSearch() {
  const val = (document.getElementById('headerSearch')?.value || document.getElementById('mobSearchInput')?.value || '').toLowerCase();
  if (!val) return;
  const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(val) || p.desc.toLowerCase().includes(val));
  renderAllProducts(filtered);
  showPage('products');
  const mobSearch = document.getElementById('mobSearch');
  if (mobSearch) mobSearch.classList.remove('show');
}

// ===== MOBILE MENU =====
function toggleMobMenu() {
  document.getElementById('mobMenu')?.classList.toggle('open');
  document.getElementById('mobOverlay')?.classList.toggle('show');
}

function toggleSearch() {
  document.getElementById('mobSearch')?.classList.toggle('show');
}

// ===== NOTIFICATIONS =====
function toggleNotif() {
  document.getElementById('notifPanel')?.classList.toggle('show');
}
document.addEventListener('click', (e) => {
  const panel = document.getElementById('notifPanel');
  if (panel && !panel.contains(e.target) && !e.target.closest('.notif-btn')) {
    panel.classList.remove('show');
  }
});

// ===== TABS =====
function switchTab(tab) {
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  document.querySelectorAll('.dashboard-tabs .tab-btn').forEach(b => b.classList.remove('active'));
  const content = document.getElementById('tab-' + tab);
  if (content) content.classList.add('active');
  const tabs = document.querySelectorAll('.dashboard-tabs .tab-btn');
  const tabMap = { orders: 0, profile: 1, address: 2, agent: 3 };
  if (tabs[tabMap[tab]]) tabs[tabMap[tab]].classList.add('active');
}

// ===== LOGIN =====
function switchLoginTab(tab) {
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('signupForm').style.display = tab === 'signup' ? 'block' : 'none';
  document.getElementById('loginTabBtn')?.classList.toggle('active', tab === 'login');
  document.getElementById('signupTabBtn')?.classList.toggle('active', tab === 'signup');
}

function sendOTP() {
  const mobile = document.getElementById('loginMobile')?.value;
  if (!mobile || mobile.length < 10) { showToast('⚠️ Enter a valid mobile number'); return; }
  document.getElementById('otpSection').style.display = 'block';
  showToast(`📱 OTP sent to ${mobile}`);
}

function verifyOTP() {
  const otp = document.getElementById('otpInput')?.value;
  if (!otp || otp.length < 4) { showToast('⚠️ Enter a valid OTP'); return; }
  showToast('✅ Login successful!');
  setTimeout(() => showPage('dashboard'), 500);
}

function doSignup() {
  showToast('✅ Account created! Welcome to Sumaiya Graphics!');
  setTimeout(() => showPage('dashboard'), 500);
}

// ===== AGENT =====
function copyReferral() {
  navigator.clipboard?.writeText('https://sumaiyagraphics.com/ref/agent123').catch(() => { });
  showToast('✅ Referral link copied!');
}

// ===== INVOICE =====
function downloadInvoice() {
  showToast('📄 Invoice download starting...');
}

// ===== TESTIMONIALS AUTO SCROLL =====
function setupTestimonials() {
  const track = document.getElementById('testimonialTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  if (!track || !dotsContainer) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  dotsContainer.innerHTML = Array.from({ length: total }, (_, i) =>
    `<div class="dot ${i === 0 ? 'active' : ''}" onclick="goToTestimonial(${i})"></div>`
  ).join('');

  setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % total;
    updateTestimonial();
  }, 4000);
}

function goToTestimonial(i) {
  testimonialIndex = i;
  updateTestimonial();
}

function updateTestimonial() {
  const track = document.getElementById('testimonialTrack');
  if (!track) return;
  const cardWidth = track.querySelector('.testimonial-card')?.offsetWidth + 20 || 0;
  track.style.transform = `translateX(-${testimonialIndex * cardWidth}px)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === testimonialIndex));
}

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== PWA INSTALL =====
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.createElement('button');
  btn.textContent = '📱 Install App';
  btn.className = 'btn-primary';
  btn.style.cssText = 'position:fixed;bottom:80px;left:16px;z-index:999;font-size:12px;padding:8px 14px';
  btn.onclick = async () => {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') btn.remove();
    deferredPrompt = null;
  };
  document.body.appendChild(btn);
});

// ===== HEADER SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const header = document.getElementById('desktopHeader');
  if (header) {
    header.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,.3)' : '0 2px 20px rgba(0,0,0,.15)';
  }
});
