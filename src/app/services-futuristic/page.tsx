'use client';

import { motion } from 'framer-motion';
import { 
  Cloud, 
  Shield, 
  Cpu, 
  Database, 
  Network, 
  Smartphone, 
  Bot, 
  Lock,
  Zap,
  Server,
  Code,
  Rocket
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ServicesFuturistic() {
  const { t } = useTheme();

  const services = [
    { 
      icon: Cloud, 
      title: 'Cloud Solutions', 
      description: 'Scalable cloud infrastructure and migration services for modern enterprises' 
    },
    { 
      icon: Shield, 
      title: 'Cybersecurity', 
      description: 'Advanced threat protection and security consulting to safeguard your digital assets' 
    },
    { 
      icon: Cpu, 
      title: 'AI & Machine Learning', 
      description: 'Intelligent automation and predictive analytics to transform your business operations' 
    },
    { 
      icon: Database, 
      title: 'Data Analytics', 
      description: 'Turn your data into actionable insights with advanced analytics and visualization' 
    },
    { 
      icon: Network, 
      title: 'Network Infrastructure', 
      description: 'Robust networking solutions ensuring seamless connectivity and performance' 
    },
    { 
      icon: Smartphone, 
      title: 'Mobile Development', 
      description: 'Native and cross-platform mobile apps that engage and delight users' 
    },
    { 
      icon: Bot, 
      title: 'Automation & DevOps', 
      description: 'Streamline operations with intelligent automation and continuous delivery' 
    },
    { 
      icon: Lock, 
      title: 'Compliance & Governance', 
      description: 'Ensure regulatory compliance with our comprehensive governance frameworks' 
    },
  ];

  const stats = [
    { value: '99.9%', label: 'Uptime Guarantee' },
    { value: '24/7', label: 'Support Available' },
    { value: '500+', label: 'Projects Delivered' },
    { value: '50+', label: 'Expert Team Members' },
  ];

  const benefits = [
    { icon: Server, title: 'Enterprise-Grade', description: 'Solutions built for scale and reliability' },
    { icon: Code, title: 'Custom Development', description: 'Tailored solutions for your unique needs' },
    { icon: Rocket, title: 'Rapid Deployment', description: 'Get to market faster with agile methodologies' },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section - Futuristic */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzE2YTM0YSIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMiIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
        </div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 px-6 py-3 bg-primary-500/20 backdrop-blur-sm border border-primary-400/30 rounded-full">
                <Zap className="w-5 h-5 text-primary-400" />
                <span className="text-primary-300 font-medium">{t.pages.services.title}</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Next-Gen IT Services
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              {t.pages.services.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </section>

      {/* Stats Section - Futuristic */}
      <section className="py-20 bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-gradient-to-br from-primary-900/30 to-gray-800/30 backdrop-blur-sm border border-primary-500/20 rounded-2xl hover:border-primary-400/40 transition-all"
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - Futuristic */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Our Service Portfolio</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Cutting-edge technology solutions powered by innovation
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-green-400 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500" />
                  
                  <div className="relative p-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-3xl hover:border-primary-500/50 transition-all h-full">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-green-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-white group-hover:text-primary-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section - Futuristic */}
      <section className="py-20 bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="gradient-text">Why Choose Our Services</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl hover:border-primary-500/50 transition-all"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-white">{benefit.title}</h3>
                  <p className="text-gray-400">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section - Futuristic */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzE2YTM0YSIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMiIvPjwvZz48L3N2Zz4=')] opacity-20"></div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Accelerate Your Digital Transformation?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss how our services can power your business forward
            </p>
            <a href="/contact" className="btn-primary inline-block">
              {t.nav.getStarted}
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
