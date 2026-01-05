'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Sparkles, Rocket, Zap, Cpu, Network, Brain, Eye, Lock, Terminal } from 'lucide-react';

export default function HomeFuturistic() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Hero Section with Animated Background */}
      <section className="relative min-h-screen flex items-center justify-center pt-20">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-green-900/20">
          <div className="absolute inset-0" style={{
            backgroundImage: `
              linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'grid-move 20s linear infinite',
          }} />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-8"
            >
              <div className="inline-block">
                <div className="relative">
                  <div className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-primary-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                    FUTURE
                  </div>
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-500 rounded-full animate-ping" />
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-500 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-6xl font-bold mb-6 font-heading"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
                Next-Gen Technology Solutions
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto"
            >
              Harness the power of AI, quantum computing, and advanced automation to propel your business into tomorrow
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Link href="/contact" className="group relative px-8 py-4 bg-gradient-to-r from-primary-600 to-cyan-600 rounded-full font-bold text-lg overflow-hidden transition-all hover:shadow-2xl hover:shadow-primary-500/50">
                <span className="relative z-10 flex items-center justify-center">
                  Enter the Future
                  <Rocket className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              
              <Link href="/services" className="px-8 py-4 border-2 border-primary-500 rounded-full font-bold text-lg hover:bg-primary-500/10 transition-all">
                Explore Tech
              </Link>
            </motion.div>
          </motion.div>

          {/* Floating Tech Icons */}
          <div className="absolute inset-0 pointer-events-none">
            {[Cpu, Network, Brain, Zap, Eye, Lock].map((Icon, index) => (
              <motion.div
                key={index}
                className="absolute"
                style={{
                  left: `${20 + (index * 15)}%`,
                  top: `${30 + (index % 3) * 20}%`,
                }}
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 10, -10, 0],
                  opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                  duration: 3 + index,
                  repeat: Infinity,
                  delay: index * 0.5,
                }}
              >
                <Icon className="w-12 h-12 text-primary-500/30" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Features Grid */}
      <section className="section-padding relative">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent">
              Advanced Capabilities
            </h2>
            <p className="text-xl text-gray-400">Cutting-edge solutions for forward-thinking enterprises</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Brain, title: 'AI & Machine Learning', desc: 'Neural networks that learn and adapt' },
              { icon: Network, title: 'Quantum Computing', desc: 'Process data at unprecedented speeds' },
              { icon: Lock, title: 'Blockchain Security', desc: 'Immutable and decentralized protection' },
              { icon: Eye, title: 'Computer Vision', desc: 'See and understand the digital world' },
              { icon: Terminal, title: 'Edge Computing', desc: 'Real-time processing at the source' },
              { icon: Sparkles, title: 'IoT Integration', desc: 'Connected ecosystems that think' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all" />
                <div className="relative bg-gray-900/50 backdrop-blur-sm border border-primary-500/30 rounded-2xl p-8 hover:border-primary-500 transition-all">
                  <feature.icon className="w-12 h-12 text-primary-400 mb-4" />
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Counter */}
      <section className="section-padding bg-gradient-to-r from-primary-900/30 to-purple-900/30">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '99.9%', label: 'Uptime' },
              { value: '<10ms', label: 'Latency' },
              { value: '10PB+', label: 'Data Processed' },
              { value: '24/7', label: 'AI Monitoring' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400 uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 via-purple-600/20 to-pink-600/20" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Ready to Evolve?
            </h2>
            <p className="text-2xl text-gray-300 mb-10">
              Step into the future of technology with TechVoid
            </p>
            <Link href="/contact" className="inline-flex items-center px-12 py-5 bg-gradient-to-r from-primary-600 to-purple-600 rounded-full font-bold text-xl hover:shadow-2xl hover:shadow-primary-500/50 transition-all">
              Initiate Contact
              <ArrowRight className="w-6 h-6 ml-2" />
            </Link>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        @keyframes grid-move {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(50px);
          }
        }
      `}</style>
    </div>
  );
}
