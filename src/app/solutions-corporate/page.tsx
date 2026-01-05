'use client';

import { useTheme } from '@/contexts/ThemeContext';
import { motion } from 'framer-motion';
import { FolderKanban, Briefcase, TrendingUp, Users, Target, Award, CheckCircle, ArrowRight, Building2, BarChart3 } from 'lucide-react';
import Image from 'next/image';

export default function SolutionsCorporatePage() {
  const { t } = useTheme();

  const caseStudies = [
    {
      title: 'Global Banking Transformation',
      client: 'Fortune 500 Financial Institution',
      industry: 'Finance',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=800&q=80',
      results: ['40% Cost Reduction', '3x Faster Processing', '99.9% Uptime'],
      icon: Briefcase,
    },
    {
      title: 'Healthcare Data Platform',
      client: 'Leading Healthcare Provider',
      industry: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
      results: ['50% Efficiency Gain', 'HIPAA Compliant', '1M+ Records/Day'],
      icon: FolderKanban,
    },
    {
      title: 'E-commerce Scalability',
      client: 'International Retail Chain',
      industry: 'Retail',
      image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&q=80',
      results: ['5x Traffic Handling', '35% Conversion Increase', '24/7 Availability'],
      icon: TrendingUp,
    },
    {
      title: 'Manufacturing IoT Solution',
      client: 'Automotive Manufacturer',
      industry: 'Manufacturing',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80',
      results: ['30% Productivity Boost', 'Predictive Maintenance', 'Real-time Analytics'],
      icon: Target,
    },
    {
      title: 'Cloud Migration Strategy',
      client: 'Enterprise Software Company',
      industry: 'Technology',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
      results: ['Zero Downtime Migration', '60% Infrastructure Savings', 'Auto-scaling'],
      icon: Building2,
    },
    {
      title: 'Customer Analytics Platform',
      client: 'Telecommunications Leader',
      industry: 'Telecommunications',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      results: ['Real-time Insights', '25% Churn Reduction', 'AI-Powered'],
      icon: BarChart3,
    },
  ];

  const industries = [
    { name: 'Financial Services', projects: 45, icon: Briefcase },
    { name: 'Healthcare', projects: 38, icon: Award },
    { name: 'Manufacturing', projects: 52, icon: Target },
    { name: 'Retail & E-commerce', projects: 41, icon: TrendingUp },
  ];

  const clientTestimonials = [
    {
      quote: 'TechVoid delivered exceptional results that exceeded our expectations. Their professional approach and technical expertise were instrumental in our digital transformation.',
      author: 'James Mitchell',
      role: 'CEO, Global Finance Corp',
      company: 'Fortune 500',
    },
    {
      quote: 'The team\'s dedication to understanding our business needs and delivering tailored solutions made all the difference. Highly recommended for enterprise projects.',
      author: 'Dr. Emily Watson',
      role: 'CIO, HealthCare Systems',
      company: 'Healthcare Leader',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200 pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full mb-6 font-semibold">
              <Award className="w-5 h-5" />
              <span>Award-Winning Solutions</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              {t.solutions.heroTitle}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              {t.solutions.heroSubtitle}
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                View Case Studies
              </button>
              <button className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-primary-600 hover:text-primary-600 transition-colors">
                Download Portfolio
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              {t.solutions.title}
            </h2>
            <p className="text-gray-600 text-lg">
              Proven success across industries and enterprise scales
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={study.image}
                    alt={study.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold text-gray-900">
                      {study.industry}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                      <study.icon className="w-5 h-5 text-primary-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {study.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 mb-4">{study.client}</p>

                  <div className="space-y-2 mb-6">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span>{result}</span>
                      </div>
                    ))}
                  </div>

                  <button className="flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
                    <span>Read Case Study</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Industry Expertise
            </h2>
            <p className="text-gray-600 text-lg">
              Deep domain knowledge across critical sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 border-2 border-gray-200 rounded-xl p-6 hover:border-primary-600 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <industry.icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {industry.name}
                </h3>
                <p className="text-2xl font-bold text-primary-600 mb-1">
                  {industry.projects}+
                </p>
                <p className="text-gray-600">Completed Projects</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Client Testimonials
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {clientTestimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl shadow-lg p-8"
              >
                <Users className="w-12 h-12 text-primary-600 mb-6" />
                <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="border-t border-gray-200 pt-6">
                  <p className="text-gray-900 font-bold text-lg">{testimonial.author}</p>
                  <p className="text-gray-600">{testimonial.role}</p>
                  <p className="text-primary-600 font-semibold mt-1">{testimonial.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Start Your Success Story
            </h2>
            <p className="text-primary-100 text-xl mb-8">
              Partner with us to transform your business with proven enterprise solutions
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-10 py-5 bg-white text-primary-600 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors">
                Schedule Consultation
              </button>
              <button className="px-10 py-5 bg-primary-700 text-white border-2 border-white rounded-lg font-bold text-lg hover:bg-primary-800 transition-colors">
                Contact Sales
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
