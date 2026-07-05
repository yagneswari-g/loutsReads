import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiMail, FiPhone, FiSend, FiCheck } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const contactInfo = [
  {
    icon: <FiMapPin className="text-emerald-500 text-xl" />,
    label: 'Location',
    value: 'Bangalore, India',
    sub: 'Karnataka 560001',
  },
  {
    icon: <FiMail className="text-emerald-500 text-xl" />,
    label: 'Email',
    value: 'lotusreads@gmail.com',
    sub: 'We reply within 24 hours',
  },
  {
    icon: <FiPhone className="text-emerald-500 text-xl" />,
    label: 'Phone',
    value: '+91 98765 43210',
    sub: 'Mon–Sat, 9am–6pm IST',
  },
];

const social = [
  { icon: <FaFacebook />, label: 'Facebook', href: '#', color: 'hover:bg-blue-600' },
  { icon: <FaTwitter />, label: 'Twitter', href: '#', color: 'hover:bg-sky-500' },
  { icon: <FaInstagram />, label: 'Instagram', href: '#', color: 'hover:bg-pink-600' },
  { icon: <FaYoutube />, label: 'YouTube', href: '#', color: 'hover:bg-red-600' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required.';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters.';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  const handleChange = (f) => (e) => {
    setForm(prev => ({ ...prev, [f]: e.target.value }));
    setErrors(prev => ({ ...prev, [f]: '' }));
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-slate-900">
      <Navbar />
      <div className="pt-16">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-emerald-700 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white mb-3">Get in Touch</h1>
              <p className="text-emerald-200 text-lg max-w-xl mx-auto">
                Have a question, suggestion, or just want to say hello? We'd love to hear from you.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Left: Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact cards */}
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-book flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center flex-shrink-0">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-stone-400 dark:text-stone-500 text-xs font-semibold uppercase tracking-wider mb-0.5">{info.label}</p>
                    <p className="text-slate-800 dark:text-stone-100 font-semibold">{info.value}</p>
                    <p className="text-stone-500 dark:text-stone-400 text-xs mt-0.5">{info.sub}</p>
                  </div>
                </motion.div>
              ))}

              {/* Social */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl p-5 shadow-book">
                <p className="text-stone-400 dark:text-stone-500 text-xs font-semibold uppercase tracking-wider mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {social.map(s => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className={`w-10 h-10 rounded-xl bg-stone-100 dark:bg-slate-700 ${s.color} flex items-center justify-center text-stone-600 dark:text-stone-300 hover:text-white transition-all duration-200`}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* About card */}
              <div className="bg-gradient-to-br from-emerald-800 to-emerald-700 rounded-2xl p-6 text-white">
                <h3 className="font-playfair font-bold text-xl mb-2">LotusReads</h3>
                <p className="text-emerald-100 text-sm leading-relaxed">
                  A curated book store dedicated to helping readers discover life-changing books across science, history, self-help, and more.
                </p>
              </div>
            </div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:col-span-3"
            >
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-book">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-5">
                      <FiCheck className="text-emerald-500 text-4xl" />
                    </div>
                    <h3 className="font-playfair text-2xl font-bold text-slate-800 dark:text-stone-100 mb-2">Message Sent!</h3>
                    <p className="text-stone-500 dark:text-stone-400 mb-6 max-w-xs">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                      className="btn-primary text-sm"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h2 className="font-playfair text-2xl font-bold text-slate-800 dark:text-stone-100 mb-1">Send a Message</h2>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mb-7">Fill out the form and we'll respond as soon as possible.</p>

                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-stone-600 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Your Name</label>
                          <input
                            id="contact-name"
                            type="text"
                            value={form.name}
                            onChange={handleChange('name')}
                            placeholder="John Doe"
                            className="input-field"
                          />
                          {errors.name && <p className="text-rose-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div>
                          <label className="block text-stone-600 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Email Address</label>
                          <input
                            id="contact-email"
                            type="email"
                            value={form.email}
                            onChange={handleChange('email')}
                            placeholder="you@example.com"
                            className="input-field"
                          />
                          {errors.email && <p className="text-rose-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-stone-600 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Subject (Optional)</label>
                        <input
                          id="contact-subject"
                          type="text"
                          value={form.subject}
                          onChange={handleChange('subject')}
                          placeholder="What's this about?"
                          className="input-field"
                        />
                      </div>

                      <div>
                        <label className="block text-stone-600 dark:text-stone-400 text-xs font-semibold uppercase tracking-wider mb-1.5">Message</label>
                        <textarea
                          id="contact-message"
                          rows={5}
                          value={form.message}
                          onChange={handleChange('message')}
                          placeholder="Tell us how we can help you…"
                          className="input-field resize-none"
                        />
                        {errors.message && <p className="text-rose-500 text-xs mt-1">{errors.message}</p>}
                      </div>

                      <button
                        id="contact-submit"
                        type="submit"
                        disabled={loading}
                        className="w-full btn-primary flex items-center justify-center gap-2 text-sm"
                      >
                        {loading ? (
                          <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                          </svg>
                        ) : <FiSend />}
                        {loading ? 'Sending…' : 'Send Message'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
