'use client';

import { motion } from 'framer-motion';
import { Heart, Sparkles, Rocket, Star, Palette, Zap } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function AboutCreative() {
  const { t } = useTheme();

  const features = [
    { icon: Heart, title: t.about.mission, description: t.about.missionDesc, color: 'from-pink-500 to-rose-500' },
    { icon: Star, title: t.about.vision, description: t.about.visionDesc, color: 'from-yellow-500 to-orange-500' },
    { icon: Sparkles, title: t.about.values, description: t.about.valuesDesc, color: 'from-purple-500 to-pink-500' },
  ];

  const stats = [
    { value: '500+', label: t.about.clients, emoji: '🎉' },
    { value: '1000+', label: t.about.projects, emoji: '🚀' },
    { value: '50+', label: t.about.team, emoji: '👥' },
    { value: '15+', label: t.about.years, emoji: '⭐' },
  ];

  return (
    <main className="min-h-screen pt-20 overflow-hidden">
      {/* Hero Section - Creative */}
      <section className="relative py-32 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
        {/* Floating shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-pink-400 to-rose-400 rounded-full opacity-20 blur-2xl"
            animate={{
              y: [0, 50, 0],
              x: [0, 30, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-br from-purple-400 to-indigo-400 rounded-full opacity-20 blur-3xl"
            animate={{
              y: [0, -30, 0],
              x: [0, -40, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 left-1/3 w-40 h-40 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full opacity-20 blur-2xl"
            animate={{
              y: [0, 40, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 6, repeat: Infinity }}
          />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
              className="inline-block mb-6"
            >
              <div className="flex items-center gap-2 px-6 py-3 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full shadow-lg">
                <Palette className="w-5 h-5 text-purple-600" />
                <span className="font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {t.about.title}
                </span>
              </div>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                {t.about.heroTitle}
              </span>
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
              {t.about.heroSubtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Creative */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 200
                }}
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow"
              >
                <div className="text-5xl mb-3">{stat.emoji}</div>
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-700 dark:text-gray-300 font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Creative */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, rotate: -5 }}
                  whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, type: 'spring' }}
                  whileHover={{ y: -10, rotate: 2 }}
                  className="relative group"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity`} />
                  
                  <div className="relative p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section - Creative */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                {t.about.team}
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t.about.teamDesc}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { emoji: '👨‍💻', color: 'from-blue-400 to-cyan-400' },
              { emoji: '👩‍🎨', color: 'from-pink-400 to-rose-400' },
              { emoji: '👨‍🔬', color: 'from-green-400 to-emerald-400' },
              { emoji: '👩‍💼', color: 'from-purple-400 to-indigo-400' },
              { emoji: '👨‍🚀', color: 'from-orange-400 to-red-400' },
              { emoji: '👩‍🔧', color: 'from-yellow-400 to-orange-400' },
            ].map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.05, rotate: 3 }}
                className="relative group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${member.color} rounded-3xl opacity-10 group-hover:opacity-20 transition-opacity blur-xl`} />
                
                <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all">
                  <div className={`w-full aspect-square bg-gradient-to-br ${member.color} rounded-2xl mb-6 flex items-center justify-center text-6xl`}>
                    {member.emoji}
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Team Member</h3>
                  <p className="text-purple-600 dark:text-purple-400 mb-2 font-semibold">Position</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Creative problem solver</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Creative */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 relative overflow-hidden">
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              animate={{ rotate: [0, 5, 0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-6"
            >
              🚀
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              {t.about.ctaTitle}
            </h2>
            <p className="text-xl text-white/90 mb-8">
              {t.about.ctaSubtitle}
            </p>
            <a href="/contact" className="btn-secondary inline-block">
              {t.nav.getStarted}
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
