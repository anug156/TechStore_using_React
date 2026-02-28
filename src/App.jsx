import ProductCard from "./components/ProductCard";
import "./App.css";
import products from "./components/data";
import { useState } from "react";
function App() {
  //Brands
  const allBrands = [...new Set(products.map((product) => product.brand))];
  //state
  //Cart-array of products added to cart
  const [cartItems, setCartItems] = useState([]);

  //Wishlist - array of product ids which are wishlisted
  const [wishlistedItems, setWishlistedItems] = useState([]);

  //Search - array of products matching search term
  const [searchTerm, setSearchTerm] = useState("");

  //Brand filter - selected brand ("ALL - means show all")
  const [selectedBrand, setSelectedBrand] = useState("All");

  //sort - how to sort products (price low to high, price high to low, rating)
  const [sortBy, setSortBy] = useState("");

  //Theme - dark/light mode
  const [isDarkMode, setIsDarkMode] = useState(true);

  //Cart Drawer visibility
  const [isCartOpen, setIsCartOpen] = useState(false);

  function toggleTheme() {
    setIsDarkMode(!isDarkMode);
    document.body.classList.toggle("light-mode");
  }

  function onAddToCart(product) {
    if (cartItems.find((item) => item.id === product.id)) {
      //product is there in cart, increase quantity
      setCartItems(
        cartItems.map(
          (
            item, //Array of objects
          ) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
        ),
      );
    } else {
      //product is not there in cart, add with quantity 1
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  }

  //Calculate total items in cart by summing up quantity of each item
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  //calculate total price by summing up price * quantity of each item
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  //wishlist toggle function
  function onToggleWishlist(productId) {
    if (wishlistedItems.includes(productId)) {
      //already wishlisted, remove from wishlist
      setWishlistedItems(wishlistedItems.filter((id) => id !== productId));
    } else {
      //not wishlisted, add to wishlist
      setWishlistedItems([...wishlistedItems, productId]);
    }
  }

  function onRemoveFromCart(productId) {
    setCartItems(cartItems.filter((item) => item.id !== productId));
  }

  //STEP 1: Filter products based on search term and selected brand
  let filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand =
      selectedBrand === "All" || product.brand === selectedBrand;

    return matchesSearch && matchesBrand;
  });

  //STEP 2: Sort products based on sortBy state
  if (sortBy === "priceLowToHigh") {
    filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "priceHighToLow") {
    filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price);
  } else if (sortBy === "rating") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.rating - a.rating,
    );
  } else if (sortBy === "discount") {
    filteredProducts = [...filteredProducts].sort((a, b) => {
      const discountA = parseInt(a.discount) || 0;
      const discountB = parseInt(b.discount) || 0;
      return discountB - discountA;
    });
  } else {
    //default sorting by id (original order)
    filteredProducts.sort((a, b) => a.id - b.id);
  }

  return (
    <div className={`app ${isDarkMode ? "dark" : "light"}`}>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="/" className="logo">
            <span className="logo-icon">🚀</span>
            TechStore
          </a>

          <div className="search-container">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search gadgets, accessories..."
              className="search-input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="nav-actions">
            <button
              className="icon-btn theme-toggle"
              onClick={toggleTheme}
              title="Toggle Theme"
            >
              {isDarkMode ? "☀️" : "🌙"}
            </button>
            <button className="icon-btn wishlist-btn" title="Wishlist">
              ❤️
              {wishlistedItems.length > 0 && (
                <span className="badge">{wishlistedItems.length}</span>
              )}
            </button>
            <button
              className="icon-btn cart-btn"
              onClick={() => setIsCartOpen(true)}
              title="Cart"
            >
              🛒
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
            <button className="nav-btn primary">Sign In</button>
          </div>
        </div>
      </nav>

      {/* Cart Drawer */}
      <div
        className={`drawer-overlay ${isCartOpen ? "open" : ""}`}
        onClick={() => setIsCartOpen(false)}
      >
        <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-header">
            <h2>Your Cart 🛍️</h2>
            <button className="close-btn" onClick={() => setIsCartOpen(false)}>
              ✕
            </button>
          </div>
          <div className="drawer-content">
            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <p>Your cart is empty 💨</p>
                <button
                  className="btn-primary"
                  style={{ marginTop: "20px" }}
                  onClick={() => setIsCartOpen(false)}
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />
                  <div className="cart-item-info">
                    <h4 className="item-name">{item.name}</h4>
                    <p className="item-price">₹ {item.price}</p>
                    <div className="item-controls">
                      <span>Qty: {item.quantity}</span>
                      <button
                        className="delete-btn"
                        onClick={() => onRemoveFromCart(item.id)}
                      >
                        Remove 🗑️
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          {cartItems.length > 0 && (
            <div className="drawer-footer">
              <div className="total-row">
                <span>Total:</span>
                <span>₹ {totalPrice}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout 💳</button>
            </div>
          )}
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">New Arrivals 2025</p>
          <h1 className="hero-title">
            The Future of Tech
            <br />
            <span className="hero-highlight">Is Here.</span>
          </h1>
          <p className="hero-description">
            Discover the latest in premium technology. From powerful computers
            to cutting-edge smartphones, find everything you need in one place.
          </p>
          <div className="hero-cta">
            <button className="btn-primary">Explore Products</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">50K+</span>
            <span className="stat-label">Happy Customers</span>
          </div>
          <div className="stat">
            <span className="stat-number">200+</span>
            <span className="stat-label">Premium Products</span>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Customer Support</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section" id="products">
        <div className="section-header">
          <h2 className="section-title">Best Sellers</h2>
          <p className="section-subtitle">
            Our most popular products loved by customers
          </p>
        </div>
        {/* Filters */}
        <div className="product-filters">
          {/* Brand Filter */}
          <div className="brand-filters">
            <button
              className={`filter-chip ${selectedBrand === "All" ? "active" : ""}`}
              onClick={() => setSelectedBrand("All")}
            >
              All
            </button>
            {allBrands.map((brand) => (
              <button
                key={brand}
                className={`filter-chip ${selectedBrand === brand ? "active" : ""}`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="filter-group">
            <label htmlFor="sortBy">Sort By:</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Default</option>
              <option value="priceLowToHigh">Price: Low to High</option>
              <option value="priceHighToLow">Price: High to Low</option>
              <option value="rating">Rating</option>
              <option value="discount">Discount</option>
            </select>
          </div>
        </div>
        {/*cart summary*/}
        {cartCount > 0 && (
          <div className="cart-summary">
            <p>
              Cart Items: <span>{cartCount}</span>
            </p>
            <p>
              Total Price: <span>₹ {totalPrice.toLocaleString()}</span>
            </p>
          </div>
        )}
        <div className="product-grid">
          {filteredProducts.map((data) => {
            return (
              <ProductCard
                key={data.id}
                id={data.id}
                image={data.image}
                name={data.name}
                price={data.price}
                originalPrice={data.originalPrice}
                discount={data.discount}
                rating={data.rating}
                isBestSeller={data.isBestSeller}
                isWishlisted={wishlistedItems.includes(data.id)}
                onAddToCart={() => onAddToCart(data)}
                onToggleWishlist={onToggleWishlist}
              />
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2024 TechStore. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
