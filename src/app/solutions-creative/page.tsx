'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { motion } from 'framer-motion';
import { Palette, Sparkles, Rocket, Heart, Zap, Camera, Wand2, Star, ArrowRight, Smile } from 'lucide-react';

export default function SolutionsCreativePage() {
  const { t } = useTheme();

  const projects = [
    {
      title: 'Brand Revolution 🎨',
      category: 'Branding & Identity',
      description: 'Complete brand transformation for a lifestyle startup',
      gradient: 'from-purple-400 via-pink-400 to-red-400',
      icon: Palette,
      emoji: '🎨',
    },
    {
      title: 'Digital Magic ✨',
      category: 'Web Experience',
      description: 'Interactive web experience with stunning animations',
      gradient: 'from-cyan-400 via-blue-400 to-indigo-400',
      icon: Sparkles,
      emoji: '✨',
    },
    {
      title: 'Launch Success 🚀',
      category: 'Product Launch',
      description: 'Multi-channel campaign that generated massive buzz',
      gradient: 'from-orange-400 via-red-400 to-pink-400',
      icon: Rocket,
      emoji: '🚀',
    },
    {
      title: 'Social Impact 💜',
      category: 'Social Campaign',
      description: 'Heartwarming campaign that touched millions',
      gradient: 'from-pink-400 via-purple-400 to-indigo-400',
      icon: Heart,
      emoji: '💜',
    },
    {
      title: 'Speed & Energy ⚡',
      category: 'Mobile App',
      description: 'Lightning-fast app with delightful interactions',
      gradient: 'from-yellow-400 via-orange-400 to-red-400',
      icon: Zap,
      emoji: '⚡',
    },
    {
      title: 'Visual Stories 📸',
      category: 'Photography Platform',
      description: 'Platform for creators to share their visual journey',
      gradient: 'from-green-400 via-teal-400 to-cyan-400',
      icon: Camera,
      emoji: '📸',
    },
    {
      title: 'Design Magic 🪄',
      category: 'UI/UX Design',
      description: 'Magical user experience that delights every user',
      gradient: 'from-purple-400 via-fuchsia-400 to-pink-400',
      icon: Wand2,
      emoji: '🪄',
    },
    {
      title: 'Premium Touch 🌟',
      category: 'Luxury Brand',
      description: 'Sophisticated digital presence for luxury market',
      gradient: 'from-amber-400 via-yellow-400 to-orange-400',
      icon: Star,
      emoji: '🌟',
    },
    {
      title: 'Joy & Delight 😊',
      category: 'Entertainment',
      description: 'Fun and engaging experience that brings smiles',
      gradient: 'from-rose-400 via-pink-400 to-purple-400',
      icon: Smile,
      emoji: '😊',
    },
  ];

  const categories = [
    { name: 'Branding', count: '50+', emoji: '🎨', color: 'from-purple-400 to-pink-500' },
    { name: 'Web Design', count: '80+', emoji: '💻', color: 'from-blue-400 to-cyan-500' },
    { name: 'Mobile Apps', count: '45+', emoji: '📱', color: 'from-orange-400 to-red-500' },
    { name: 'Campaigns', count: '60+', emoji: '🚀', color: 'from-green-400 to-teal-500' },
  ];

  const testimonials = [
    {
      quote: 'Working with this team was an absolute joy! They brought our vision to life in the most creative and unexpected ways. 10/10 would recommend! 🎉',
      author: 'Sophie Turner',
      role: 'Founder, Creative Studio',
      emoji: '💕',
    },
    {
      quote: 'The creativity and attention to detail exceeded all our expectations. Our brand has never looked better! Truly magical work! ✨',
      author: 'Alex Chen',
      role: 'Marketing Director, Innovation Hub',
      emoji: '🌈',
    },
  ];

  // Floating shapes for background
  const floatingShapes = [
    { emoji: '⭐', delay: 0 },
    { emoji: '💫', delay: 2 },
    { emoji: '✨', delay: 4 },
    { emoji: '🌟', delay: 1 },
    { emoji: '💖', delay: 3 },
    { emoji: '🎨', delay: 5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900 overflow-hidden">
      {/* Floating Background Shapes */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {floatingShapes.map((shape, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-20"
            animate={{
              y: [0, -30, 0],
              x: [0, Math.random() * 20 - 10, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: 10 + shape.delay,
              repeat: Infinity,
              delay: shape.delay,
            }}
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          >
            {shape.emoji}
          </motion.div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-3 rounded-full mb-6 font-bold shadow-lg">
              <Sparkles className="w-5 h-5" />
              <span>Award-Winning Creative Work ✨</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
              {t.solutions.heroTitle} 🎨
            </h1>
            <p className="text-2xl text-gray-700 max-w-3xl mx-auto mb-8 font-medium">
              {t.solutions.heroSubtitle} 💫
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white rounded-3xl font-bold hover:shadow-2xl hover:scale-105 transition-all">
                Explore Our Work 🚀
              </button>
              <button className="px-8 py-4 bg-white border-4 border-purple-300 text-purple-600 rounded-3xl font-bold hover:border-pink-400 hover:text-pink-600 transition-all">
                Let's Collaborate 💜
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-4">
              {t.solutions.title} 🌟
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-xl font-medium">
              Beautiful work that makes people smile 😊
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative group cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${project.gradient} rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all h-full`}>
                  <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl p-6 h-full flex flex-col">
                    <div className="text-5xl mb-4">{project.emoji}</div>
                    
                    <span className="inline-block bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/50 dark:to-pink-900/50 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-full text-sm font-bold mb-4 w-fit">
                      {project.category}
                    </span>

                    <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex items-center gap-2 text-purple-600 font-bold group-hover:gap-3 transition-all">
                      <span>View Project</span>
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Decorative circles */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-lg" />
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-white rounded-full shadow-lg" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-4">
              What We Create 🎯
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-xl font-medium">
              Diverse creative solutions for every need
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, rotate: -5 }}
                className={`bg-gradient-to-br ${category.color} rounded-3xl p-8 text-center shadow-xl text-white`}
              >
                <div className="text-6xl mb-4">{category.emoji}</div>
                <h3 className="text-3xl font-black mb-2">{category.count}</h3>
                <p className="font-bold text-lg">{category.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-white mb-4">
              Happy Clients 💖
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                whileHover={{ rotate: -2 }}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border-4 border-purple-200 dark:border-purple-700"
              >
                <div className="text-5xl mb-6">{testimonial.emoji}</div>
                <p className="text-gray-700 dark:text-gray-300 text-lg mb-6 leading-relaxed font-medium">
                  "{testimonial.quote}"
                </p>
                <div className="border-t-4 border-purple-100 dark:border-purple-800 pt-6">
                  <p className="text-gray-900 dark:text-white font-black text-lg">{testimonial.author}</p>
                  <p className="text-purple-600 font-semibold">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 rounded-3xl p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Decorative elements */}
            <div className="absolute top-4 right-4 text-4xl">✨</div>
            <div className="absolute bottom-4 left-4 text-4xl">🎨</div>
            <div className="absolute top-1/2 left-4 text-3xl">💫</div>
            
            <h2 className="text-5xl md:text-6xl font-black text-white mb-6 relative z-10">
              Let's Create Magic Together! 🪄
            </h2>
            <p className="text-white text-2xl mb-8 font-medium relative z-10">
              Ready to bring your creative vision to life? 🌈
            </p>
            <button className="px-12 py-6 bg-white dark:bg-gray-900 text-purple-600 dark:text-purple-400 rounded-3xl font-black text-xl hover:shadow-2xl hover:scale-110 transition-all relative z-10">
              Start Your Project 🚀
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
