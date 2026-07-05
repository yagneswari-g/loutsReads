import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { sliderData } from '../data/books';

const gradients = [
  'from-blue-900/80 via-blue-800/60 to-transparent',
  'from-amber-900/80 via-amber-800/60 to-transparent',
  'from-emerald-900/80 via-emerald-800/60 to-transparent',
  'from-yellow-900/80 via-yellow-800/60 to-transparent',
  'from-pink-900/80 via-pink-800/60 to-transparent',
];

export default function Slider() {
  return (
    <div className="relative w-full h-[500px] md:h-[580px] lg:h-[650px] overflow-hidden">
      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="w-full h-full"
      >
        {sliderData.map((slide, i) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              {/* Background Image */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
                onError={(e) => {
                  // Fallback gradient bg if image fails
                  e.target.style.display = 'none';
                }}
              />
              {/* Overlay gradient */}
              <div className={`absolute inset-0 bg-gradient-to-r ${gradients[i]} via-black/40 to-black/10`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* Content */}
              <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-xl">
                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.5 }}
                      className="inline-block bg-amber-500/90 text-white text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full mb-4"
                    >
                      {slide.category}
                    </motion.span>
                    <motion.h2
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.6 }}
                      className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
                    >
                      {slide.title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.5 }}
                      className="text-stone-200 text-lg mb-8 leading-relaxed"
                    >
                      {slide.subtitle}
                    </motion.p>
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="flex gap-4"
                    >
                      <Link
                        to="/books"
                        className="btn-primary text-sm"
                      >
                        {slide.cta} →
                      </Link>
                      <Link
                        to="/categories"
                        className="px-6 py-2.5 rounded-xl bg-white/10 backdrop-blur border border-white/30 text-white text-sm font-semibold hover:bg-white/20 transition-all duration-200"
                      >
                        Browse Categories
                      </Link>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
