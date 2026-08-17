"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";

const products = [
  {
    id: 1,
    name: "Farm Fresh Vegetables",
    unit: "1 combo pack",
    price: 149,
    oldPrice: 179,
    category: "Fresh",
    position: "0% 0%",
  },
  {
    id: 2,
    name: "Alphonso Mangoes",
    unit: "1 kg",
    price: 229,
    oldPrice: 279,
    category: "Fresh",
    position: "50% 0%",
  },
  {
    id: 3,
    name: "Creamy Whole Milk",
    unit: "1 litre",
    price: 68,
    oldPrice: 72,
    category: "Dairy",
    position: "100% 0%",
  },
  {
    id: 4,
    name: "Daily Baked Bread",
    unit: "400 g",
    price: 45,
    oldPrice: 55,
    category: "Bakery",
    position: "0% 100%",
  },
  {
    id: 5,
    name: "Premium Basmati Rice",
    unit: "5 kg",
    price: 549,
    oldPrice: 625,
    category: "Grocery",
    position: "50% 100%",
  },
  {
    id: 6,
    name: "Crunchy Potato Chips",
    unit: "150 g",
    price: 59,
    oldPrice: 70,
    category: "Snacks",
    position: "100% 100%",
  },
];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [cartReady, setCartReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem("apnamart-cart");
      if (savedCart) setCart(JSON.parse(savedCart));
    } catch {
      // A blocked browser storage setting should not stop the shop from working.
    } finally {
      setCartReady(true);
    }
  }, []);

  useEffect(() => {
    if (!cartReady) return;
    try {
      window.localStorage.setItem("apnamart-cart", JSON.stringify(cart));
    } catch {
      // Keep the in-memory cart available when browser storage is blocked.
    }
  }, [cart, cartReady]);

  useEffect(() => {
    if (!cartOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCartOpen(false);
    };
    document.body.classList.add("drawer-open");
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.classList.remove("drawer-open");
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [cartOpen]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const cartProducts = products.filter((product) => cart[product.id]);
  const subtotal = cartProducts.reduce(
    (sum, product) => sum + product.price * cart[product.id],
    0,
  );
  const orderTotal = subtotal + (subtotal >= 499 ? 0 : 35);

  const changeQuantity = (productId: number, change: number) => {
    setCart((current) => {
      const nextQuantity = (current[productId] ?? 0) + change;
      if (nextQuantity <= 0) {
        const next = { ...current };
        delete next[productId];
        return next;
      }
      return { ...current, [productId]: nextQuantity };
    });
  };

  const startCheckout = () => {
    setCheckoutOpen(true);
    setOrderPlaced(false);
  };

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOrderPlaced(true);
    setCart({});
  };

  const closeCart = () => {
    setCartOpen(false);
    setCheckoutOpen(false);
    setOrderPlaced(false);
  };

  return (
    <main>
      <div className="announcement">
        <span>Fresh picks, honest prices</span>
        <span>Free delivery on orders above ₹499</span>
      </div>

      <header className="site-header shell">
        <a className="brand" href="#top" aria-label="ApnaMart home">
          <span className="brand-mark">A</span>
          <span>
            Apna<span>Mart</span>
          </span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#shop">Shop</a>
          <a href="#why-us">Why us</a>
          <a href="#reviews">Reviews</a>
        </nav>
        <button
          className="cart-button"
          type="button"
          aria-label={`Open cart with ${itemCount} items`}
          onClick={() => setCartOpen(true)}
        >
          Cart <span>{itemCount}</span>
        </button>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Your neighbourhood store, now online</p>
          <h1>Everyday essentials, delivered with care.</h1>
          <p className="hero-text">
            Fresh produce, trusted household brands, and friendly local service—
            all delivered to your doorstep.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#shop">
              Shop groceries <span>→</span>
            </a>
            <div className="delivery-note">
              <strong>30–45 min</strong>
              <span>delivery nearby</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-label="Fresh grocery selection">
          <img
            src="/assets/indian-grocery-hero.webp"
            alt="Colourful fresh vegetables at a local market"
          />
          <div className="floating-card top-card">
            <span className="floating-icon">✓</span>
            <span>
              <strong>Handpicked</strong>
              <small>quality checked</small>
            </span>
          </div>
          <div className="floating-card bottom-card">
            <span className="rating">4.9</span>
            <span>
              <strong>Local favourite</strong>
              <small>200+ happy families</small>
            </span>
          </div>
        </div>
      </section>

      <section className="benefits" id="why-us">
        <div className="shell benefit-grid">
          <div>
            <span className="benefit-number">01</span>
            <p><strong>Fresh every morning</strong><br />Sourced from nearby markets</p>
          </div>
          <div>
            <span className="benefit-number">02</span>
            <p><strong>Fair local prices</strong><br />No surprise platform fees</p>
          </div>
          <div>
            <span className="benefit-number">03</span>
            <p><strong>Quick doorstep delivery</strong><br />Carefully packed for you</p>
          </div>
        </div>
      </section>

      <section className="shop-section shell" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Popular near you</p>
            <h2>Shop everyday favourites</h2>
          </div>
          <p>Fresh stock and pantry staples selected for your weekly needs.</p>
        </div>

        <div className="shop-toolbar">
          <div className="categories" aria-label="Product categories">
            {["All", "Fresh", "Dairy", "Bakery", "Grocery", "Snacks"].map((item) => (
              <button
                className={category === item ? "active" : ""}
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="search-box">
            <span>⌕</span>
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-wrap">
                <div
                  className="product-photo"
                  role="img"
                  aria-label={product.name}
                  style={{ backgroundPosition: product.position }}
                />
                <span className="sale-badge">
                  {Math.round((1 - product.price / product.oldPrice) * 100)}% off
                </span>
              </div>
              <div className="product-details">
                <p className="product-category">{product.category}</p>
                <h3>{product.name}</h3>
                <p className="product-unit">{product.unit}</p>
                <div className="product-buy-row">
                  <div>
                    <strong>₹{product.price}</strong>
                    <s>₹{product.oldPrice}</s>
                  </div>
                  {cart[product.id] ? (
                    <div className="card-quantity" aria-label={`${product.name} quantity`}>
                      <button
                        type="button"
                        onClick={() => changeQuantity(product.id, -1)}
                        aria-label={`Remove one ${product.name}`}
                      >
                        −
                      </button>
                      <strong>{cart[product.id]}</strong>
                      <button
                        type="button"
                        onClick={() => changeQuantity(product.id, 1)}
                        aria-label={`Add one more ${product.name}`}
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, 1)}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      Add <span>+</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
          {filteredProducts.length === 0 && (
            <div className="no-results">
              <strong>No products found</strong>
              <p>Try another search or choose a different category.</p>
              <button type="button" onClick={() => { setSearch(""); setCategory("All"); }}>
                Show all products
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="story shell" id="reviews">
        <div className="story-card">
          <p className="quote-mark">“</p>
          <blockquote>
            The vegetables are always fresh, delivery is quick, and it feels
            good to support a store from our own neighbourhood.
          </blockquote>
          <p><strong>Neha Patil</strong><span> · Regular customer</span></p>
        </div>
        <div className="story-copy">
          <p className="eyebrow">Local at heart</p>
          <h2>Good food. Good neighbours.</h2>
          <p>
            We bring the trust of your familiar local shop to a simple online
            experience. No confusing offers—just dependable products and people
            who care.
          </p>
          <a href="#shop">Browse all essentials <span>→</span></a>
        </div>
      </section>

      <footer>
        <div className="shell footer-content">
          <div className="brand footer-brand">
            <span className="brand-mark">A</span>
            <span>Apna<span>Mart</span></span>
          </div>
          <p>Fresh essentials from your neighbourhood, every day.</p>
          <div className="footer-links">
            <a href="#shop">Products</a>
            <a href="#why-us">About</a>
            <a href="mailto:hello@apnamart.local">Support</a>
          </div>
        </div>
      </footer>

      {cartOpen && (
        <div className="cart-layer">
          <button
            className="cart-backdrop"
            type="button"
            aria-label="Close cart"
            onClick={closeCart}
          />
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
            <div className="cart-drawer-header">
              <div>
                <p className="eyebrow">Your basket</p>
                <h2 id="cart-title">{checkoutOpen ? "Checkout" : "Shopping cart"}</h2>
              </div>
              <button className="close-cart" type="button" onClick={closeCart} aria-label="Close cart">
                ×
              </button>
            </div>

            {orderPlaced ? (
              <div className="order-success">
                <span>✓</span>
                <h3>Order received!</h3>
                <p>
                  This is a demo checkout, so no payment was charged. Your sample
                  order has been placed successfully.
                </p>
                <button type="button" className="checkout-button" onClick={closeCart}>
                  Continue shopping
                </button>
              </div>
            ) : checkoutOpen ? (
              <form className="checkout-form" onSubmit={placeOrder}>
                <button className="back-to-cart" type="button" onClick={() => setCheckoutOpen(false)}>
                  ← Back to cart
                </button>
                <div className="field-row">
                  <label>
                    Full name
                    <input type="text" name="name" placeholder="Your name" required />
                  </label>
                  <label>
                    Mobile number
                    <input
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      placeholder="10-digit number"
                      required
                    />
                  </label>
                </div>
                <label>
                  Delivery address
                  <textarea name="address" rows={3} placeholder="Flat, building, area" required />
                </label>
                <label>
                  Delivery note <span>(optional)</span>
                  <input type="text" name="note" placeholder="Landmark or special instructions" />
                </label>
                <div className="payment-card">
                  <span className="radio-dot" />
                  <div>
                    <strong>Cash on delivery</strong>
                    <p>Pay when your groceries arrive.</p>
                  </div>
                  <strong>₹{orderTotal}</strong>
                </div>
                <button className="checkout-button" type="submit">
                  Place demo order <span>₹{orderTotal}</span>
                </button>
                <p className="demo-note">Demo only — no real order or payment is processed.</p>
              </form>
            ) : cartProducts.length ? (
              <>
                <div className="cart-items">
                  {cartProducts.map((product) => (
                    <article className="cart-item" key={product.id}>
                      <div
                        className="cart-item-image"
                        role="img"
                        aria-label={product.name}
                        style={{ backgroundPosition: product.position }}
                      />
                      <div className="cart-item-copy">
                        <h3>{product.name}</h3>
                        <p>{product.unit} · ₹{product.price}</p>
                        <div className="cart-item-bottom">
                          <div className="drawer-quantity">
                            <button
                              type="button"
                              onClick={() => changeQuantity(product.id, -1)}
                              aria-label={`Remove one ${product.name}`}
                            >
                              −
                            </button>
                            <strong>{cart[product.id]}</strong>
                            <button
                              type="button"
                              onClick={() => changeQuantity(product.id, 1)}
                              aria-label={`Add one more ${product.name}`}
                            >
                              +
                            </button>
                          </div>
                          <strong>₹{product.price * cart[product.id]}</strong>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="cart-summary">
                  <div className="delivery-progress-copy">
                    {subtotal >= 499 ? (
                      <strong>✓ You unlocked free delivery</strong>
                    ) : (
                      <span>Add <strong>₹{499 - subtotal}</strong> more for free delivery</span>
                    )}
                  </div>
                  <div className="delivery-progress">
                    <span style={{ width: `${Math.min(100, (subtotal / 499) * 100)}%` }} />
                  </div>
                  <dl>
                    <div><dt>Subtotal</dt><dd>₹{subtotal}</dd></div>
                    <div><dt>Delivery</dt><dd>{subtotal >= 499 ? "Free" : "₹35"}</dd></div>
                    <div className="cart-total"><dt>Total</dt><dd>₹{orderTotal}</dd></div>
                  </dl>
                  <button className="checkout-button" type="button" onClick={startCheckout}>
                    Proceed to checkout <span>→</span>
                  </button>
                  <p className="demo-note">Safe demo checkout — no online payment.</p>
                </div>
              </>
            ) : (
              <div className="empty-cart">
                <span>0</span>
                <h3>Your cart is empty</h3>
                <p>Add some fresh favourites and they will appear here.</p>
                <button className="checkout-button" type="button" onClick={closeCart}>
                  Start shopping
                </button>
              </div>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
