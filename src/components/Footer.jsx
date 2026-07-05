import { Link } from 'react-router-dom';
import { FiBook, FiMail, FiPhone, FiMapPin, FiHeart } from 'react-icons/fi';
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';

const footerLinks = {
  "Quick Links": [
    { label: 'Home', to: '/home' },
    { label: 'Books', to: '/books' },
    { label: 'Categories', to: '/categories' },
    { label: 'Book of the Month', to: '/book-of-month' },
    { label: 'Contact', to: '/contact' },
  ],
  "Account": [
    { label: 'My Favorites', to: '/favorites' },
    { label: 'My Cart', to: '/cart' },
    { label: 'Login', to: '/login' },
    { label: 'Sign Up', to: '/' },
  ],
  "Categories": [
    { label: 'Science', to: '/categories' },
    { label: 'History', to: '/categories' },
    { label: 'Self-Help', to: '/categories' },
    { label: 'Fiction', to: '/categories' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-emerald-950 dark:bg-slate-950 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/home" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
                <FiBook className="text-white text-xl" />
              </div>
              <span className="font-playfair text-2xl font-bold text-white">
                Lotus<span className="text-amber-400">Reads</span>
              </span>
            </Link>
            <p className="text-stone-400 text-sm leading-relaxed mb-6 max-w-xs">
              Discover books that transform your mind, enrich your soul, and expand your world. Your journey to wisdom starts here.
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { icon: <FaFacebook />, href: '#', label: 'Facebook' },
                { icon: <FaTwitter />, href: '#', label: 'Twitter' },
                { icon: <FaInstagram />, href: '#', label: 'Instagram' },
                { icon: <FaYoutube />, href: '#', label: 'YouTube' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-emerald-800 hover:bg-amber-500 flex items-center justify-center text-stone-300 hover:text-white transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">{section}</h3>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-stone-400 hover:text-amber-400 text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-emerald-900 mt-12 pt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { icon: <FiMapPin className="text-amber-400" />, text: 'Bangalore, India' },
            { icon: <FiMail className="text-amber-400" />, text: 'lotusreads@gmail.com' },
            { icon: <FiPhone className="text-amber-400" />, text: '+91 98765 43210' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-stone-400 text-sm">
              {item.icon}
              {item.text}
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-emerald-900 mt-8 pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-sm">
            © {new Date().getFullYear()} LotusReads. All rights reserved.
          </p>
          <p className="text-stone-500 text-sm flex items-center gap-1">
            Made with <FiHeart className="text-rose-400" /> for book lovers everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
