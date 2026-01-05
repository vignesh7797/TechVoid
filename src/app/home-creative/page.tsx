'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Palette, Sparkles, Lightbulb, Heart, Zap, Star } from 'lucide-react';

export default function HomeCreative() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Creative Hero with Colorful Shapes */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 bg-gradient-to-br from-pink-50 via-purple-50 to-yellow-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -50, 0],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-600 rounded-full opacity-60 blur-2xl"
          />
          <motion.div
            animate={{
              x: [0, -80, 0],
              y: [0, 100, 0],
              rotate: [0, -180, -360],
            }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute top-40 right-20 w-40 h-40 bg-gradient-to-br from-yellow-400 to-orange-600 rounded-full opacity-60 blur-2xl"
          />
          <motion.div
            animate={{
              x: [0, 50, 0],
              y: [0, -80, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute bottom-40 left-1/4 w-36 h-36 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full opacity-60 blur-2xl"
          />
          <motion.div
            animate={{
              x: [0, -70, 0],
              y: [0, 60, 0],
              rotate: [0, 90, 0],
            }}
            transition={{ duration: 22, repeat: Infinity }}
            className="absolute bottom-20 right-1/3 w-28 h-28 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full opacity-60 blur-2xl"
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <Sparkles className="w-16 h-16 mx-auto text-yellow-500 animate-pulse" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-6xl md:text-8xl font-bold font-heading mb-6 leading-tight"
            >
              <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 animate-gradient">
                Think Different.
              </span>
              <br />
              <span className="text-gray-900 dark:text-white">Create Bold.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 mb-10 max-w-3xl mx-auto font-light"
            >
              Where <span className="font-bold text-pink-600">creativity</span> meets{' '}
              <span className="font-bold text-purple-600">technology</span> to craft{' '}
              <span className="font-bold text-cyan-600">extraordinary</span> digital experiences
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Link href="/contact" className="group relative px-10 py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-full font-bold text-xl text-white overflow-hidden transition-transform hover:scale-105">
                <span className="relative z-10 flex items-center justify-center">
                  Let's Create Magic
                  <Sparkles className="w-5 h-5 ml-2 group-hover:rotate-12 transition-transform" />
                </span>
              </Link>
              
              <Link href="/solutions" className="px-10 py-5 border-4 border-gray-900 dark:border-white rounded-full font-bold text-xl hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-gray-900 transition-all">
                View Our Art
              </Link>
            </motion.div>

            {/* Decorative Elements */}
            <div className="mt-16 flex justify-center gap-8">
              {[Star, Heart, Zap, Lightbulb].map((Icon, index) => (
                <motion.div
                  key={index}
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.2,
                  }}
                >
                  <Icon className="w-8 h-8 text-purple-600" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bold Stats */}
      <section className="section-padding bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '1000+', label: 'Creative Projects', emoji: '🎨' },
              { value: '200+', label: 'Happy Clients', emoji: '😊' },
              { value: '50+', label: 'Design Awards', emoji: '🏆' },
              { value: '100%', label: 'Passion', emoji: '❤️' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="transform hover:scale-110 transition-transform"
              >
                <div className="text-6xl mb-2">{stat.emoji}</div>
                <div className="text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-xl opacity-90">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Services */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-7xl font-bold font-heading mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-purple-600 to-cyan-600">
                What We Do
              </span>
            </h2>
            <p className="text-2xl text-gray-600 dark:text-gray-400">
              Transforming ideas into visual masterpieces
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { color: 'from-pink-500 to-rose-500', emoji: '🎨', title: 'Brand Design', desc: 'Creating memorable identities that stand out' },
              { color: 'from-purple-500 to-indigo-500', emoji: '💻', title: 'Web Experiences', desc: 'Beautiful interfaces that users love' },
              { color: 'from-cyan-500 to-blue-500', emoji: '📱', title: 'Mobile Apps', desc: 'Intuitive apps that delight users' },
              { color: 'from-yellow-500 to-orange-500', emoji: '🎬', title: 'Motion Design', desc: 'Animations that bring stories to life' },
              { color: 'from-green-500 to-emerald-500', emoji: '🚀', title: 'Product Launch', desc: 'Making your debut unforgettable' },
              { color: 'from-red-500 to-pink-500', emoji: '✨', title: 'Creative Strategy', desc: 'Ideas that drive results' },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-3xl transform group-hover:scale-105 transition-transform`} />
                <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 m-1 transform group-hover:-translate-y-2 transition-transform">
                  <div className="text-6xl mb-4">{service.emoji}</div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Playful CTA */}
      <section className="section-padding bg-gradient-to-br from-yellow-400 via-pink-400 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-4 h-4 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-6xl md:text-8xl font-bold font-heading mb-6">
              Ready to Be Bold?
            </h2>
            <p className="text-2xl md:text-3xl mb-10 opacity-90">
              Let's create something that makes the world go "WOW!" 🤩
            </p>
            <Link href="/contact" className="inline-flex items-center px-12 py-6 bg-white text-purple-600 hover:bg-gray-100 rounded-full font-bold text-2xl transition-all transform hover:scale-105 hover:rotate-2">
              Start Your Project
              <ArrowRight className="w-6 h-6 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}
