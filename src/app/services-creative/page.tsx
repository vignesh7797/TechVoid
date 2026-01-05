'use client';

import { motion } from 'framer-motion';
import { 
  Palette, 
  Sparkles, 
  Heart, 
  Zap, 
  Code, 
  Smartphone, 
  Video, 
  Music,
  Star,
  Rocket,
  Trophy,
  Gift
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ServicesCreative() {
  const { t } = useTheme();

  const services = [
    { 
      icon: Palette, 
      title: '🎨 Creative Design', 
      description: 'Beautiful, user-centered designs that make your brand stand out and shine',
      color: 'from-purple-500 to-pink-500'
    },
    { 
      icon: Code, 
      title: '💻 Web Development', 
      description: 'Modern, responsive websites built with the latest tech and lots of love',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: Smartphone, 
      title: '📱 Mobile Apps', 
      description: 'Delightful mobile experiences that users can\'t help but fall in love with',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      icon: Video, 
      title: '🎬 Video Production', 
      description: 'Engaging video content that tells your story in the most captivating way',
      color: 'from-red-500 to-orange-500'
    },
    { 
      icon: Sparkles, 
      title: '✨ Brand Identity', 
      description: 'Unique brand identities that capture your essence and spark connections',
      color: 'from-yellow-500 to-amber-500'
    },
    { 
      icon: Music, 
      title: '🎵 Content Creation', 
      description: 'Fresh, engaging content that resonates with your audience and drives growth',
      color: 'from-indigo-500 to-purple-500'
    },
    { 
      icon: Zap, 
      title: '⚡ Animation', 
      description: 'Eye-catching animations that bring your ideas to life in spectacular ways',
      color: 'from-pink-500 to-rose-500'
    },
    { 
      icon: Heart, 
      title: '💖 UX/UI Design', 
      description: 'Intuitive interfaces crafted with care to delight every single user',
      color: 'from-cyan-500 to-blue-500'
    },
  ];

  const stats = [
    { value: '500+', label: '😊 Happy Clients', icon: Star },
    { value: '1000+', label: '🚀 Projects', icon: Rocket },
    { value: '50+', label: '🏆 Awards', icon: Trophy },
    { value: '100%', label: '💝 Love & Care', icon: Gift },
  ];

  const benefits = [
    { 
      icon: Sparkles, 
      title: '✨ Creative Excellence', 
      description: 'Award-winning creativity that pushes boundaries',
      gradient: 'from-purple-600 via-pink-600 to-red-600'
    },
    { 
      icon: Zap, 
      title: '⚡ Lightning Fast', 
      description: 'Rapid turnaround without compromising quality',
      gradient: 'from-yellow-600 via-orange-600 to-red-600'
    },
    { 
      icon: Heart, 
      title: '💖 Made with Love', 
      description: 'Every project gets our full passion and dedication',
      gradient: 'from-pink-600 via-purple-600 to-indigo-600'
    },
  ];

  return (
    <main className="min-h-screen pt-20 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
      {/* Hero Section - Creative */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 opacity-90"></div>
        
        {/* Floating shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -50, 0],
                x: [0, 30, 0],
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <div className={`w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm`} />
            </motion.div>
          ))}
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div 
              className="inline-block mb-6"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm border-2 border-white/40 rounded-full">
                <Sparkles className="w-5 h-5 text-white" />
                <span className="text-white font-bold">{t.pages.services.title} ✨</span>
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6 text-white"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Creative Magic 🎨✨
            </motion.h1>
            <p className="text-xl text-white leading-relaxed">
              {t.pages.services.subtitle} 🚀💖
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Creative */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="text-center p-8 bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 rounded-3xl shadow-lg hover:shadow-2xl transition-all"
                >
                  <Icon className="w-12 h-12 mx-auto mb-4 text-purple-600" />
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-700 font-semibold">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Grid - Creative */}
      <section className="py-20">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Our Creative Services ✨
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Bringing your wildest ideas to life with creativity and passion 🎨
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30, rotate: -5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className="group bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all h-full border-4 border-transparent hover:border-purple-300 dark:hover:border-purple-600"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section - Creative */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
              Why You'll Love Working With Us 💖
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ scale: 1.05, y: -10 }}
                  className="text-center p-10 bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 rounded-3xl shadow-xl"
                >
                  <motion.div 
                    className={`w-24 h-24 bg-gradient-to-br ${benefit.gradient} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  >
                    <Icon className="w-12 h-12 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-700 font-medium">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fun Quote Section */}
      <section className="py-20 bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 dark:from-gray-900 dark:via-purple-900/30 dark:to-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl p-12 shadow-2xl border-4 border-purple-200 dark:border-purple-700">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-6xl mb-6"
              >
                ✨🎨💖
              </motion.div>
              <blockquote className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
                "Creativity is intelligence having fun!"
              </blockquote>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                And we have A LOT of fun creating amazing things for you! 🚀
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Creative */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-600 relative overflow-hidden">
        {/* Floating shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                scale: [1, 1.5, 1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 8 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              <Sparkles className="w-8 h-8 text-white/30" />
            </motion.div>
          ))}
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-6 text-white"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Ready to Create Something Amazing? 🚀✨
            </motion.h2>
            <p className="text-xl text-white mb-8">
              Let's turn your creative dreams into reality! 💖🎨
            </p>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <a href="/contact" className="inline-block px-10 py-4 bg-white dark:bg-gray-900 text-purple-600 dark:text-purple-400 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all">
                {t.nav.getStarted} 🎉
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
