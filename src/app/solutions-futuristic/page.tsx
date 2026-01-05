'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { motion } from 'framer-motion';
import { Grid, Box, Boxes, Zap, Cpu, Network, Shield, Sparkles, ArrowRight, Star } from 'lucide-react';

export default function SolutionsFuturisticPage() {
  const { t } = useTheme();

  const solutions = [
    {
      icon: Grid,
      title: 'AI-Powered Analytics',
      description: 'Next-generation data intelligence platform',
      gradient: 'from-cyan-500 to-blue-600',
      glow: 'shadow-cyan-500/50',
    },
    {
      icon: Cpu,
      title: 'Quantum Computing Interface',
      description: 'Revolutionary computing architecture',
      gradient: 'from-purple-500 to-pink-600',
      glow: 'shadow-purple-500/50',
    },
    {
      icon: Network,
      title: 'Neural Network Platform',
      description: 'Advanced machine learning infrastructure',
      gradient: 'from-blue-500 to-indigo-600',
      glow: 'shadow-blue-500/50',
    },
    {
      icon: Shield,
      title: 'Zero-Trust Security',
      description: 'Next-gen cybersecurity framework',
      gradient: 'from-emerald-500 to-teal-600',
      glow: 'shadow-emerald-500/50',
    },
    {
      icon: Boxes,
      title: 'Blockchain Solutions',
      description: 'Decentralized application ecosystem',
      gradient: 'from-orange-500 to-red-600',
      glow: 'shadow-orange-500/50',
    },
    {
      icon: Zap,
      title: 'Edge Computing Network',
      description: 'Ultra-low latency infrastructure',
      gradient: 'from-yellow-500 to-orange-600',
      glow: 'shadow-yellow-500/50',
    },
    {
      icon: Sparkles,
      title: 'AR/VR Experiences',
      description: 'Immersive reality solutions',
      gradient: 'from-pink-500 to-rose-600',
      glow: 'shadow-pink-500/50',
    },
    {
      icon: Box,
      title: 'IoT Ecosystem',
      description: 'Connected device management',
      gradient: 'from-indigo-500 to-purple-600',
      glow: 'shadow-indigo-500/50',
    },
    {
      icon: Grid,
      title: 'Cloud-Native Platform',
      description: 'Scalable microservices architecture',
      gradient: 'from-teal-500 to-cyan-600',
      glow: 'shadow-teal-500/50',
    },
  ];

  const industries = [
    { name: 'FinTech', count: '45+', icon: '💎' },
    { name: 'HealthTech', count: '38+', icon: '🧬' },
    { name: 'AI/ML', count: '52+', icon: '🤖' },
    { name: 'Blockchain', count: '29+', icon: '⛓️' },
  ];

  const testimonials = [
    {
      quote: 'Revolutionary technology that transformed our operations',
      author: 'Dr. Sarah Chen',
      role: 'CTO, Neural Systems Inc',
      rating: 5,
    },
    {
      quote: 'The future of computing is here',
      author: 'Marcus Rodriguez',
      role: 'CEO, Quantum Dynamics',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full"
            animate={{
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
              y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
              {t.solutions.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
              {t.solutions.heroSubtitle}
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105">
                Explore Solutions
              </button>
              <button className="px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg font-semibold hover:bg-white/20 transition-all">
                View Demo
              </button>
            </div>
          </motion.div>
        </div>

        {/* Glow Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-3xl -z-10" />
      </section>

      {/* Solutions Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {t.solutions.title}
            </h2>
            <p className="text-gray-400 text-lg">
              Cutting-edge solutions for tomorrow's challenges
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className={`relative group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 hover:shadow-2xl hover:${solution.glow} transition-all cursor-pointer`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${solution.gradient} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity`} />
                
                <div className={`w-16 h-16 bg-gradient-to-br ${solution.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg ${solution.glow}`}>
                  <solution.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {solution.title}
                </h3>
                <p className="text-gray-400 mb-6">
                  {solution.description}
                </p>

                <div className="flex items-center text-cyan-400 group-hover:text-cyan-300 transition-colors">
                  <span className="font-semibold mr-2">Learn More</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>

                {/* Glow on hover */}
                <div className={`absolute -inset-1 bg-gradient-to-br ${solution.gradient} rounded-2xl blur opacity-0 group-hover:opacity-20 transition-opacity -z-10`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 px-4 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Industries We Transform
            </h2>
            <p className="text-gray-400 text-lg">
              Leading innovation across multiple sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all"
              >
                <div className="text-5xl mb-4">{industry.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {industry.count}
                </h3>
                <p className="text-gray-400">{industry.name} Projects</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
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
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Client Success Stories
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-lg mb-6 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <p className="text-white font-semibold">{testimonial.author}</p>
                  <p className="text-gray-400 text-sm">{testimonial.role}</p>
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
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-cyan-500/20 to-blue-600/20 backdrop-blur-lg border border-white/20 rounded-3xl p-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-gray-300 text-xl mb-8">
              Join the future of technology today
            </p>
            <button className="px-10 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-bold text-lg hover:shadow-2xl hover:shadow-cyan-500/50 transition-all transform hover:scale-105">
              Start Your Journey
            </button>
          </motion.div>
        </div>

        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl -z-10" />
      </section>
    </div>
  );
}
