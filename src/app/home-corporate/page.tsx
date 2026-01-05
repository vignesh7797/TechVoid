'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Building2, TrendingUp, Users, Award, Target, Briefcase, Globe2, Shield } from 'lucide-react';

export default function HomeCorporate() {
  const achievements = [
    { icon: Building2, value: '500+', label: 'Global Clients' },
    { icon: TrendingUp, value: '$2B+', label: 'Revenue Generated' },
    { icon: Users, value: '5000+', label: 'Employees Worldwide' },
    { icon: Award, value: '50+', label: 'Industry Awards' },
  ];

  const industries = [
    { name: 'Financial Services', icon: '💰' },
    { name: 'Healthcare', icon: '🏥' },
    { name: 'Manufacturing', icon: '🏭' },
    { name: 'Retail & E-commerce', icon: '🛍️' },
    { name: 'Energy & Utilities', icon: '⚡' },
    { name: 'Telecommunications', icon: '📡' },
  ];

  return (
    <div className="min-h-screen">
      {/* Professional Hero */}
      <section className="relative min-h-[90vh] flex items-center bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 text-white pt-20">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }} />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-4 py-2 bg-primary-600/20 border border-primary-400/30 rounded-full mb-6">
                <span className="text-primary-400 font-semibold">Trusted by Fortune 500 Companies</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 leading-tight">
                Enterprise-Grade
                <br />
                <span className="text-primary-400">IT Solutions</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl">
                Delivering reliable, scalable, and secure technology solutions that drive business growth and operational excellence.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 rounded-lg font-bold text-lg transition-all">
                  Request Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link href="/solutions" className="inline-flex items-center justify-center px-8 py-4 border-2 border-white hover:bg-white hover:text-secondary-900 rounded-lg font-bold text-lg transition-all">
                  Case Studies
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="container-custom">
          <p className="text-center text-gray-600 dark:text-gray-400 mb-8 uppercase tracking-wider text-sm font-semibold">
            Trusted by Leading Organizations Worldwide
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            {['Microsoft', 'IBM', 'Oracle', 'SAP', 'Cisco', 'Amazon'].map((company) => (
              <div key={company} className="text-2xl font-bold text-gray-400">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section-padding bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Our Track Record
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Proven excellence in delivering enterprise solutions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-white dark:bg-gray-900 rounded-xl shadow-lg"
              >
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-8 h-8 text-primary-600" />
                </div>
                <div className="text-4xl font-bold text-primary-600 mb-2">{item.value}</div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="relative h-[500px] rounded-xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop"
                  alt="Professional team meeting"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
                Comprehensive IT Services
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                We provide end-to-end IT solutions tailored to your business needs, ensuring seamless integration and optimal performance.
              </p>

              <div className="space-y-6">
                {[
                  { icon: Target, title: 'Strategic IT Consulting', desc: 'Align technology with business objectives' },
                  { icon: Shield, title: 'Enterprise Security', desc: 'Comprehensive cybersecurity solutions' },
                  { icon: Globe2, title: 'Cloud Transformation', desc: 'Migrate and optimize cloud infrastructure' },
                  { icon: Briefcase, title: 'Managed Services', desc: '24/7 monitoring and support' },
                ].map((service, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{service.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link href="/services" className="inline-flex items-center mt-8 text-primary-600 font-bold text-lg hover:gap-2 transition-all">
                View All Services
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section-padding bg-secondary-900 text-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-400">
              Deep expertise across multiple sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="text-center p-6 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-all cursor-pointer"
              >
                <div className="text-4xl mb-3">{industry.icon}</div>
                <div className="font-semibold text-sm">{industry.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center text-white">
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Partner with TechVoid
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how we can help transform your enterprise
            </p>
            <Link href="/contact" className="inline-flex items-center px-8 py-4 bg-white text-primary-600 hover:bg-gray-100 rounded-lg font-bold text-lg transition-all">
              Schedule Executive Briefing
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
