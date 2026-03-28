import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHandshake, FaUsers, FaGraduationCap, FaAward, FaHeart } from 'react-icons/fa';

import heroPortrait from '../assets/images/hero-portrait.png';
import galleryImg1 from '../assets/images/625100370_122141145410965974_8434407951299517801_n.jpg';
import galleryImg2 from '../assets/images/626425372_122141500490965974_5202334024337052767_n.jpg';
import galleryImg3 from '../assets/images/629309122_122141961452965974_8498870193709116066_n.jpg';

const HeroSection = () => {

  const features = [
    { icon: FaHandshake, textBn: 'জনসেবা', textEn: 'Public Service', color: 'text-yellow-300' },
    { icon: FaUsers, textBn: 'সমাজ উন্নয়ন', textEn: 'Community Development', color: 'text-blue-300' },
    { icon: FaGraduationCap, textBn: 'শিক্ষা সংস্কার', textEn: 'Education Reform', color: 'text-green-300' }
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-gray-900 text-white min-h-[90vh] flex items-center">
      {/* Enhanced Animated Background Pattern */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bg-accent/40 w-[700px] h-[700px] rounded-full -top-48 -left-48 blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1.3, 1, 1.3],
            rotate: [0, -90, 0],
            opacity: [0.6, 0.3, 0.6]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bg-primary-light/40 w-[700px] h-[700px] rounded-full -bottom-48 -right-48 blur-3xl"
        ></motion.div>
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bg-secondary/30 w-[500px] h-[500px] rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 blur-3xl"
        ></motion.div>
      </div>

      {/* Diagonal Light Rays */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: [0.3, 0.6, 0.3], x: ['-100%', '200%'] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, delay: i * 2 }}
            className="absolute h-full w-32 bg-gradient-to-r from-transparent via-white to-transparent transform -skew-x-12"
            style={{ top: `${i * 20}%` }}
          />
        ))}
      </div>

      {/* Grid Pattern Overlay with shimmer */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: 'linear-gradient(rgba(253, 185, 19, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(253, 185, 19, 0.5) 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }}></div>

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => {
          const randomX = (i * 73) % window.innerWidth;
          const randomY = (i * 137) % window.innerHeight;
          const randomDuration = 3 + (i % 5);
          const randomDelay = (i % 5);
          
          return (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-accent rounded-full"
              initial={{ 
                x: randomX, 
                y: randomY,
                opacity: 0 
              }}
              animate={{ 
                y: [null, -100],
                opacity: [0, 1, 0]
              }}
              transition={{ 
                duration: randomDuration, 
                repeat: Infinity,
                delay: randomDelay 
              }}
            />
          );
        })}
      </div>

      <div className="relative z-10 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid items-center grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-3 px-6 py-2.5 mb-8 text-sm font-bold tracking-wider bg-gradient-to-r from-white/15 to-white/5 backdrop-blur-md border-2 border-white/30 rounded-full shadow-2xl hover:border-accent/50 transition-all group"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent shadow-lg shadow-accent/50"></span>
              </span>
              <span className="text-white/90 group-hover:text-white transition-colors">Bangladesh Jamaat-e-Islami • যশোর-৪</span>
            </motion.div>
            
            <h1 className="mb-8 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl xl:text-7xl drop-shadow-2xl">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="block mb-3 text-white"
              >
                প্রফেসর
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="block bg-gradient-to-r from-accent via-accent-light to-accent bg-clip-text text-transparent animate-pulse"
                style={{ animationDuration: '3s' }}
              >
                গোলাম রাসুল
              </motion.span>
            </h1>
            
            <p className="mb-4 text-lg md:text-xl text-green-50/90 leading-relaxed max-w-xl">
              যশোর জেলা নেতৃত্ব | কেন্দ্রীয় মজলিশে শূরা সদস্য
            </p>
            
            <p className="mb-8 text-base md:text-lg text-green-100/80 leading-relaxed max-w-xl">
              জনগণের সেবায় নিবেদিত একজন দায়িত্বশীল নেতা। শিক্ষা, স্বাস্থ্য ও সামাজিক উন্নয়নে প্রতিশ্রুতিবদ্ধ।
            </p>

            {/* Quick Features - Enhanced */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="relative group flex flex-col items-center p-5 bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-md rounded-2xl border-2 border-white/20 hover:border-accent/50 transition-all shadow-lg hover:shadow-2xl overflow-hidden"
                >
                  {/* Background glow */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  {/* Icon with glow */}
                  <div className="relative mb-3">
                    <div className="absolute inset-0 bg-accent/30 blur-xl rounded-full group-hover:bg-accent/50 transition-all"></div>
                    <div className="relative w-14 h-14 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all">
                      <feature.icon className={`text-3xl ${feature.color} group-hover:scale-110 transition-transform`} />
                    </div>
                  </div>
                  
                  <p className="text-sm font-bold text-center text-white mb-1">{feature.textBn}</p>
                  <p className="text-xs text-green-200/90">{feature.textEn}</p>
                  
                  {/* Bottom accent line */}
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </motion.div>
              ))}
            </div>
            
            <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-5">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/about"
                  className="relative block px-10 py-4 font-bold text-center overflow-hidden rounded-2xl shadow-2xl group"
                >
                  {/* Animated gradient background */}
                  <span className="absolute inset-0 bg-gradient-to-r from-white via-accent-light to-white"></span>
                  <span className="absolute inset-0 bg-gradient-to-r from-accent-light via-white to-accent-light opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                  
                  {/* Shimmer effect */}
                  <span className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100"></span>
                  
                  <span className="relative z-10 text-primary group-hover:text-primary-dark transition-colors flex items-center justify-center gap-2">
                    আমার সম্পর্কে জানুন
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </Link>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                whileHover={{ scale: 1.08, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to="/contact"
                  className="relative block px-10 py-4 font-bold text-center text-white overflow-hidden rounded-2xl shadow-2xl group border-2 border-white/30 backdrop-blur-sm"
                >
                  {/* Hover background */}
                  <span className="absolute inset-0 bg-gradient-to-r from-white/10 to-white/5 group-hover:from-white group-hover:to-white transition-all duration-300"></span>
                  
                  {/* Glow effect */}
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl bg-white/50"></span>
                  
                  <span className="relative z-10 group-hover:text-primary transition-colors flex items-center justify-center gap-2">
                    যোগাযোগ করুন
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Portrait Image & Gallery - Enhanced */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative order-1 lg:order-2 space-y-6"
          >
            {/* Main Portrait */}
            <div className="relative">
              {/* Glowing background layers */}
              <div className="absolute -inset-4 bg-gradient-to-r from-accent via-primary-light to-accent opacity-20 blur-3xl rounded-3xl animate-pulse" style={{ animationDuration: '4s' }}></div>
              
              <div className="relative z-10 overflow-hidden rounded-3xl shadow-2xl group">
                {/* Multiple ring borders */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-accent via-accent-light to-accent opacity-75 rounded-3xl blur-sm group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute -inset-1 bg-gradient-to-br from-primary via-primary-light to-accent opacity-50 rounded-3xl"></div>
                
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl overflow-hidden">
                  <motion.img
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    src={heroPortrait}
                    alt="Professor Golam Rasul"
                    className="w-full h-auto object-cover relative z-10"
                  />
                  
                  {/* Multi-layered gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-40 pointer-events-none"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-primary/30 opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"></div>
                  
                  {/* Shimmer effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity shimmer pointer-events-none"></div>
                </div>
              </div>

              {/* Animated decorative elements */}
              <motion.div 
                animate={{ 
                  y: [0, -15, 0],
                  rotate: [0, 2, 0]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -z-10 -bottom-6 -right-6 w-full h-full border-4 border-accent/30 rounded-3xl"
              ></motion.div>
            
            {/* Floating glow orbs */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-10 -right-10 w-48 h-48 bg-accent/30 rounded-full blur-3xl"
            ></motion.div>
            <motion.div 
              animate={{ 
                scale: [1.2, 1, 1.2],
                opacity: [0.6, 0.3, 0.6]
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 w-48 h-48 bg-primary-light/30 rounded-full blur-3xl"
            ></motion.div>

            {/* Enhanced Stats Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 1.2, duration: 0.6, type: "spring" }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="absolute -bottom-6 -left-6 bg-gradient-to-br from-white via-accent-light to-white text-primary px-8 py-5 rounded-2xl shadow-2xl border-4 border-accent/30 backdrop-blur-sm"
            >
              <div className="relative">
                <p className="text-4xl font-extrabold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">20+</p>
                <p className="text-sm font-bold mt-1">বছরের অভিজ্ঞতা</p>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-accent rounded-full animate-pulse shadow-lg shadow-accent/50"></div>
              </div>
            </motion.div>

              {/* Decorative corner accents */}
              <div className="absolute top-4 right-4 w-16 h-16 border-t-4 border-r-4 border-accent/50 rounded-tr-2xl"></div>
              <div className="absolute bottom-4 left-4 w-16 h-16 border-b-4 border-l-4 border-accent/50 rounded-bl-2xl"></div>
            </div>

            {/* Gallery Grid - Community Work Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="grid grid-cols-3 gap-3"
            >
              {[galleryImg1, galleryImg2, galleryImg3].map((img, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.7 + idx * 0.1 }}
                  whileHover={{ scale: 1.1, zIndex: 10 }}
                  className="relative group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
                >
                  {/* Image */}
                  <div className="aspect-square">
                    <img 
                      src={img} 
                      alt={`Community work ${idx + 1}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
                  
                  {/* Icon overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border-2 border-white/50">
                      {idx === 0 && <FaUsers className="text-white text-xl" />}
                      {idx === 1 && <FaAward className="text-accent text-xl" />}
                      {idx === 2 && <FaHeart className="text-red-400 text-xl" />}
                    </div>
                  </div>
                  
                  {/* Border glow on hover */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/50 rounded-xl transition-all"></div>
                </motion.div>
              ))}
            </motion.div>

            {/* Gallery label */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-center"
            >
              <p className="text-sm text-white/80 font-medium">জনগণের সাথে • With the People</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
