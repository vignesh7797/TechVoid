'use client';

import { motion } from 'framer-motion';
import { 
  Building2, 
  Briefcase, 
  Shield, 
  Settings, 
  Users, 
  TrendingUp, 
  FileCheck, 
  Award,
  CheckCircle,
  BarChart3,
  Lightbulb,
  Target
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ServicesCorporate() {
  const { t } = useTheme();

  const services = [
    { 
      icon: Building2, 
      title: 'Enterprise Solutions', 
      description: 'Comprehensive IT infrastructure and enterprise resource planning systems' 
    },
    { 
      icon: Shield, 
      title: 'Security & Compliance', 
      description: 'Robust security frameworks ensuring regulatory compliance and data protection' 
    },
    { 
      icon: Settings, 
      title: 'IT Consulting', 
      description: 'Strategic technology consulting to align IT with your business objectives' 
    },
    { 
      icon: Users, 
      title: 'Managed Services', 
      description: '24/7 monitoring and management of your IT infrastructure and applications' 
    },
    { 
      icon: TrendingUp, 
      title: 'Business Intelligence', 
      description: 'Advanced analytics and reporting solutions for data-driven decision making' 
    },
    { 
      icon: FileCheck, 
      title: 'Quality Assurance', 
      description: 'Comprehensive testing services ensuring software quality and reliability' 
    },
    { 
      icon: Award, 
      title: 'Digital Transformation', 
      description: 'End-to-end digital transformation strategies and implementation support' 
    },
    { 
      icon: Briefcase, 
      title: 'Project Management', 
      description: 'Professional project management services with proven methodologies' 
    },
  ];

  const stats = [
    { value: '500+', label: 'Enterprise Clients' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '15+', label: 'Years Experience' },
    { value: '1000+', label: 'Projects Delivered' },
  ];

  const benefits = [
    { icon: CheckCircle, title: 'Proven Track Record', description: 'Delivering excellence across industries for over 15 years' },
    { icon: BarChart3, title: 'Measurable Results', description: 'ROI-focused solutions with clear metrics and KPIs' },
    { icon: Lightbulb, title: 'Expert Team', description: 'Certified professionals with deep industry expertise' },
  ];

  return (
    <main className="min-h-screen pt-20 bg-gray-50">
      {/* Hero Section - Corporate */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80')] bg-cover bg-center opacity-10"></div>
        
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-block mb-6">
              <div className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg">
                <Building2 className="w-5 h-5 text-white" />
                <span className="text-white font-medium">{t.pages.services.title}</span>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Professional IT Services
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed">
              {t.pages.services.subtitle}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section - Corporate */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 bg-gray-50 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - Corporate */}
      <section className="py-20 bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Our Service Offerings
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive solutions tailored to meet your business needs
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
                  className="group bg-white border border-gray-200 rounded-lg p-8 hover:shadow-xl transition-all h-full"
                >
                  <div className="w-16 h-16 bg-primary-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
                    <Icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section - Corporate */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Why Partner With Us
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-8 bg-gray-50 border border-gray-200 rounded-lg"
                >
                  <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-10 h-10 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonial Section - Corporate */}
      <section className="py-20 bg-gray-100">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-white border border-gray-200 rounded-lg p-12 shadow-lg">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-10 h-10 text-primary-600" />
                </div>
                <blockquote className="text-2xl text-gray-700 italic mb-6">
                  "Working with TechVoid has transformed our IT infrastructure. Their professional approach and deep expertise have been invaluable."
                </blockquote>
                <div className="font-semibold text-gray-900">John Smith</div>
                <div className="text-gray-600">CTO, Enterprise Corp</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Corporate */}
      <section className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Elevate Your Business?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Schedule a consultation with our experts to discuss your requirements
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary inline-block">
                {t.nav.getStarted}
              </a>
              <a href="/solutions" className="inline-block px-8 py-3 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                View Case Studies
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
