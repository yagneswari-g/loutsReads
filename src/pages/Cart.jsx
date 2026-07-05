import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiTrash2, FiMinus, FiPlus, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { cart, removeCart, updateQty, clearCartAll, cartTotal, showToast } = useApp();

  const handleCheckout = () => {
    if (cart.length === 0) return;
    showToast('🎉 Order placed successfully! Thank you for shopping with LotusReads.', 'success');
    clearCartAll();
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-700 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="flex items-center gap-3 mb-2">
                <FiShoppingCart className="text-emerald-300 text-3xl" />
                <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white">My Cart</h1>
              </div>
              <p className="text-emerald-200 text-lg">
                {cart.length > 0 ? `${cart.length} item${cart.length !== 1 ? 's' : ''} in your cart` : 'Your cart is empty'}
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {cart.length > 0 ? (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-slate-700 dark:text-stone-200 text-lg">Cart Items</h2>
                  <button
                    onClick={clearCartAll}
                    className="text-rose-500 hover:text-rose-600 text-sm font-medium flex items-center gap-1 transition-colors"
                  >
                    <FiTrash2 className="text-xs" /> Clear All
                  </button>
                </div>

                <AnimatePresence>
                  {cart.map((item, i) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white dark:bg-slate-800 rounded-2xl p-4 shadow-book flex gap-4 items-center"
                    >
                      {/* Image */}
                      <div className="w-20 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-stone-100 dark:bg-slate-700">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          onError={e => { e.target.style.display = 'none'; }}
                        />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-playfair font-bold text-slate-800 dark:text-stone-100 text-sm line-clamp-1">{item.title}</h3>
                        <p className="text-stone-500 dark:text-stone-400 text-xs mb-1">by {item.author}</p>
                        <p className="text-stone-400 dark:text-stone-500 text-xs mb-2">{item.category}</p>
                        <p className="text-emerald-700 dark:text-emerald-400 font-bold">₹{item.price}</p>
                      </div>

                      {/* Quantity */}
                      <div className="flex flex-col items-end gap-3">
                        <div className="flex items-center gap-2 bg-stone-100 dark:bg-slate-700 rounded-xl p-1">
                          <button
                            onClick={() => updateQty(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-lg bg-white dark:bg-slate-600 flex items-center justify-center text-stone-600 dark:text-stone-300 hover:bg-stone-50 transition-colors shadow-sm"
                          >
                            <FiMinus className="text-xs" />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-slate-700 dark:text-stone-200">{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-lg bg-emerald-700 flex items-center justify-center text-white hover:bg-emerald-600 transition-colors shadow-sm"
                          >
                            <FiPlus className="text-xs" />
                          </button>
                        </div>
                        <div className="text-right">
                          <p className="text-slate-800 dark:text-stone-100 font-bold text-sm">₹{item.price * item.quantity}</p>
                          <button
                            onClick={() => removeCart(item.id)}
                            className="text-rose-500 hover:text-rose-600 text-xs flex items-center gap-0.5 mt-1 transition-colors"
                          >
                            <FiTrash2 className="text-xs" /> Remove
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-book sticky top-24">
                  <h2 className="font-playfair font-bold text-slate-800 dark:text-stone-100 text-xl mb-5">Order Summary</h2>

                  <div className="space-y-3 mb-5">
                    {cart.map(item => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-stone-500 dark:text-stone-400 line-clamp-1 flex-1 pr-2">{item.title} × {item.quantity}</span>
                        <span className="text-slate-700 dark:text-stone-200 font-medium flex-shrink-0">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-stone-100 dark:border-slate-700 pt-4 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-stone-500 dark:text-stone-400 text-sm">Subtotal</span>
                      <span className="font-semibold text-slate-700 dark:text-stone-200">₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-stone-500 dark:text-stone-400 text-sm">Shipping</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold text-sm">Free</span>
                    </div>
                    <div className="flex justify-between items-center mt-3 pt-3 border-t border-stone-100 dark:border-slate-700">
                      <span className="font-bold text-slate-800 dark:text-stone-100 text-lg">Total</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 text-2xl">₹{cartTotal}</span>
                    </div>
                  </div>

                  <button
                    id="checkout-btn"
                    onClick={handleCheckout}
                    className="w-full btn-primary text-sm flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout <FiArrowRight />
                  </button>

                  <Link
                    to="/books"
                    className="block text-center text-emerald-700 dark:text-emerald-400 text-sm font-medium mt-4 hover:text-emerald-600 transition-colors"
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-28 text-center"
            >
              <div className="w-28 h-28 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6">
                <FiShoppingCart className="text-5xl text-emerald-500" />
              </div>
              <h2 className="font-playfair text-3xl font-bold text-slate-700 dark:text-stone-200 mb-3">Your Cart is Empty</h2>
              <p className="text-stone-500 dark:text-stone-400 text-lg mb-8 max-w-md">
                Discover amazing books and add them to your cart to get started.
              </p>
              <Link to="/books" className="btn-primary">
                Explore Books →
              </Link>
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
}
