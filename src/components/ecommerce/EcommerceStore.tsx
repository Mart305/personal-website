import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
}

const products: Product[] = [
  {
    id: 1,
    name: 'Gaming Laptop',
    description: 'RTX 3080, 32GB RAM, 1TB SSD, and a 240Hz display.',
    price: 1999.99,
    image:
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Computers',
    rating: 4.8,
  },
  {
    id: 2,
    name: 'Wireless Headphones',
    description: 'Noise-cancelling with 30-hour battery and over-ear comfort.',
    price: 249.99,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Audio',
    rating: 4.5,
  },
  {
    id: 3,
    name: 'Gaming Mouse',
    description: '16000 DPI optical sensor with programmable buttons and RGB.',
    price: 79.99,
    image:
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Accessories',
    rating: 4.7,
  },
  {
    id: 4,
    name: 'Mechanical Keyboard',
    description: 'Cherry MX switches, per-key RGB, and anti-ghosting.',
    price: 149.99,
    image:
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Accessories',
    rating: 4.9,
  },
  {
    id: 5,
    name: '4K Monitor',
    description: '32-inch UHD panel with HDR, 144Hz, and adaptive sync.',
    price: 499.99,
    image:
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    category: 'Monitors',
    rating: 4.6,
  },
  {
    id: 6,
    name: 'Gaming Chair',
    description: 'Adjustable lumbar support, 4D armrests, and full recline.',
    price: 249.99,
    image: '/images/gaming-chair.jpg',
    category: 'Furniture',
    rating: 4.3,
  },
];

const categories = Array.from(new Set(products.map((p) => p.category)));

type SortOption = 'rating' | 'price-asc' | 'price-desc';
type CartMap = Record<number, number>;

const currency = (n: number) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD' });

const EcommerceStore: React.FC = () => {
  const [cart, setCart] = useState<CartMap>({});
  const [showCart, setShowCart] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'payment' | 'done'>('cart');
  const [isProcessing, setIsProcessing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortOption, setSortOption] = useState<SortOption>('rating');
  const [form, setForm] = useState({ name: '', email: '', address: '', cardNumber: '', expiryDate: '', cvv: '' });

  const cartEntries = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => ({ product: products.find((p) => p.id === Number(id))!, qty }))
        .filter((e) => e.qty > 0),
    [cart]
  );
  const cartCount = cartEntries.reduce((sum, e) => sum + e.qty, 0);
  const cartTotal = cartEntries.reduce((sum, e) => sum + e.product.price * e.qty, 0);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return products
      .filter((p) => (selectedCategory ? p.category === selectedCategory : true))
      .filter((p) => (q ? p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) : true))
      .sort((a, b) =>
        sortOption === 'price-asc'
          ? a.price - b.price
          : sortOption === 'price-desc'
          ? b.price - a.price
          : b.rating - a.rating
      );
  }, [selectedCategory, searchQuery, sortOption]);

  const addToCart = (id: number) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const changeQty = (id: number, delta: number) =>
    setCart((c) => {
      const next = Math.max(0, (c[id] ?? 0) + delta);
      const copy = { ...c };
      if (next === 0) delete copy[id];
      else copy[id] = next;
      return copy;
    });
  const removeItem = (id: number) =>
    setCart((c) => {
      const copy = { ...c };
      delete copy[id];
      return copy;
    });

  const openCart = () => {
    setCheckoutStep('cart');
    setShowCart(true);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutStep('done');
      setCart({});
    }, 1400);
  };

  const inputClass =
    'w-full bg-ink border border-edge rounded-lg py-2 px-3.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent';

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
      <header className="mb-10 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="font-mono text-sm text-mist mb-2">
            <span className="text-accent">~</span>/demos <span className="text-gray-600">$</span> npm
            run store
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Tech Store</h1>
          <p className="text-mist max-w-2xl">
            An e-commerce demo with search, filters, a real cart, and a mock checkout. No actual
            charges — the card number can be anything.
          </p>
        </div>
        <button onClick={openCart} className="btn-accent relative">
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-white text-ink text-xs font-bold rounded-full h-6 min-w-6 px-1 flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      {/* Filters */}
      <div className="bg-panel border border-edge rounded-xl p-5 mb-6 space-y-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search products…"
          className={inputClass}
          aria-label="Search products"
        />
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
              selectedCategory === null
                ? 'bg-accent text-ink font-semibold'
                : 'bg-ink border border-edge text-mist hover:border-accent/50 hover:text-accent'
            }`}
          >
            all
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
              className={`px-3 py-1.5 rounded-lg font-mono text-xs transition-colors ${
                selectedCategory === cat
                  ? 'bg-accent text-ink font-semibold'
                  : 'bg-ink border border-edge text-mist hover:border-accent/50 hover:text-accent'
              }`}
            >
              {cat.toLowerCase()}
            </button>
          ))}
          <div className="ml-auto">
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as SortOption)}
              className="bg-ink border border-edge text-mist rounded-lg px-3 py-1.5 font-mono text-xs focus:outline-none focus:border-accent"
              aria-label="Sort products"
            >
              <option value="rating">top rated</option>
              <option value="price-asc">price: low to high</option>
              <option value="price-desc">price: high to low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-panel border border-edge rounded-xl overflow-hidden hover:border-gray-700 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2 right-2 bg-ink/85 backdrop-blur-sm font-mono text-xs text-accent px-2 py-1 rounded-md">
                  ★ {product.rating}
                </span>
                <span className="absolute bottom-2 left-2 bg-ink/85 backdrop-blur-sm font-mono text-xs text-mist px-2 py-1 rounded-md">
                  {product.category}
                </span>
              </div>
              <div className="p-4 flex flex-col flex-grow">
                <h3 className="font-semibold text-white mb-1">{product.name}</h3>
                <p className="text-sm text-mist mb-4 flex-grow">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-white">{currency(product.price)}</span>
                  <button
                    onClick={() => addToCart(product.id)}
                    className="font-mono text-xs px-3.5 py-2 rounded-lg bg-accent text-ink font-semibold hover:bg-emerald-300 transition-colors"
                  >
                    add to cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-panel border border-edge rounded-xl p-12 text-center">
          <p className="text-white font-semibold mb-1">No products found</p>
          <p className="text-sm text-mist mb-5">Nothing matches those filters.</p>
          <button
            className="btn-outline"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory(null);
            }}
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Cart / checkout modal */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[70] p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCart(false)}
          >
            <motion.div
              className="bg-panel border border-edge rounded-xl w-full max-w-lg max-h-[85vh] overflow-y-auto"
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-edge flex items-center justify-between sticky top-0 bg-panel">
                <h2 className="font-mono text-accent">
                  {checkoutStep === 'cart' ? 'your cart' : checkoutStep === 'payment' ? 'checkout' : 'order complete'}
                </h2>
                <button
                  onClick={() => setShowCart(false)}
                  className="text-mist hover:text-white transition-colors text-xl leading-none px-1"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              {checkoutStep === 'cart' && (
                <div className="p-6">
                  {cartEntries.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-white font-semibold mb-1">Your cart is empty</p>
                      <p className="text-sm text-mist">Add something from the store first.</p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-4 mb-6">
                        {cartEntries.map(({ product, qty }) => (
                          <div key={product.id} className="flex items-center gap-3">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-14 h-14 object-cover rounded-lg border border-edge"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-white font-medium truncate">{product.name}</p>
                              <p className="font-mono text-xs text-mist">{currency(product.price)}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => changeQty(product.id, -1)}
                                className="w-7 h-7 rounded-md border border-edge text-mist hover:border-accent hover:text-accent transition-colors"
                                aria-label={`Decrease ${product.name} quantity`}
                              >
                                −
                              </button>
                              <span className="font-mono text-sm text-white w-5 text-center">{qty}</span>
                              <button
                                onClick={() => changeQty(product.id, 1)}
                                className="w-7 h-7 rounded-md border border-edge text-mist hover:border-accent hover:text-accent transition-colors"
                                aria-label={`Increase ${product.name} quantity`}
                              >
                                +
                              </button>
                            </div>
                            <button
                              onClick={() => removeItem(product.id)}
                              className="font-mono text-xs text-red-400/80 hover:text-red-400 transition-colors"
                            >
                              remove
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-edge pt-4 flex items-center justify-between mb-5">
                        <span className="text-mist">Total</span>
                        <span className="text-xl font-bold text-white">{currency(cartTotal)}</span>
                      </div>
                      <button onClick={() => setCheckoutStep('payment')} className="btn-accent w-full justify-center">
                        Proceed to checkout
                      </button>
                    </>
                  )}
                </div>
              )}

              {checkoutStep === 'payment' && (
                <form onSubmit={handleCheckout} className="p-6 space-y-4">
                  <div>
                    <label className="block font-mono text-xs text-mist mb-1.5">full name</label>
                    <input name="name" value={form.name} onChange={handleFormChange} required className={inputClass} placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-mist mb-1.5">email</label>
                    <input type="email" name="email" value={form.email} onChange={handleFormChange} required className={inputClass} placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-mist mb-1.5">shipping address</label>
                    <input name="address" value={form.address} onChange={handleFormChange} required className={inputClass} placeholder="123 Main St, City" />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-mist mb-1.5">card number</label>
                    <input name="cardNumber" value={form.cardNumber} onChange={handleFormChange} required maxLength={19} inputMode="numeric" className={inputClass} placeholder="4242 4242 4242 4242" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs text-mist mb-1.5">expiry</label>
                      <input name="expiryDate" value={form.expiryDate} onChange={handleFormChange} required maxLength={5} className={inputClass} placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block font-mono text-xs text-mist mb-1.5">cvv</label>
                      <input name="cvv" value={form.cvv} onChange={handleFormChange} required maxLength={4} inputMode="numeric" className={inputClass} placeholder="123" />
                    </div>
                  </div>
                  <div className="border-t border-edge pt-4 flex items-center justify-between">
                    <span className="text-mist">Total</span>
                    <span className="text-xl font-bold text-white">{currency(cartTotal)}</span>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="btn-outline flex-1 justify-center"
                    >
                      Back
                    </button>
                    <button type="submit" disabled={isProcessing} className="btn-accent flex-1 justify-center disabled:opacity-60">
                      {isProcessing ? 'Processing…' : 'Pay now'}
                    </button>
                  </div>
                </form>
              )}

              {checkoutStep === 'done' && (
                <div className="p-10 text-center">
                  <div className="mx-auto mb-5 w-16 h-16 rounded-full bg-accent-dim flex items-center justify-center">
                    <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Order complete</h3>
                  <p className="text-sm text-mist mb-6">
                    Thanks for testing the demo — no cards were harmed in this checkout.
                  </p>
                  <button onClick={() => setShowCart(false)} className="btn-accent">
                    Continue shopping
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EcommerceStore;
