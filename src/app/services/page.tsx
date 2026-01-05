'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Cloud, Shield, Code, Database, Globe, Cpu, Zap, Settings, ArrowRight } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      desc: 'Scalable cloud infrastructure and migration services',
      features: ['AWS, Azure, GCP expertise', 'Cloud migration & optimization', 'Serverless architecture', 'Container orchestration'],
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      desc: 'Comprehensive security solutions',
      features: ['Security audits & testing', 'Threat detection & response', 'Compliance management', 'Data encryption'],
    },
    {
      icon: Code,
      title: 'Custom Development',
      desc: 'Tailored software solutions',
      features: ['Web & mobile apps', 'API development', 'Legacy modernization', 'Microservices architecture'],
    },
    {
      icon: Database,
      title: 'Data Analytics',
      desc: 'Transform data into insights',
      features: ['Business intelligence', 'Data warehousing', 'Predictive analytics', 'Real-time dashboards'],
    },
    {
      icon: Globe,
      title: 'Digital Transformation',
      desc: 'Modernize your business processes',
      features: ['Process automation', 'Digital strategy', 'Change management', 'Innovation consulting'],
    },
    {
      icon: Cpu,
      title: 'AI & Machine Learning',
      desc: 'Intelligent automation solutions',
      features: ['ML model development', 'Natural language processing', 'Computer vision', 'Predictive modeling'],
    },
    {
      icon: Settings,
      title: 'Managed IT Services',
      desc: '24/7 support and maintenance',
      features: ['Infrastructure monitoring', 'Helpdesk support', 'System administration', 'Performance optimization'],
    },
    {
      icon: Zap,
      title: 'DevOps & Automation',
      desc: 'Streamline your operations',
      features: ['CI/CD pipelines', 'Infrastructure as code', 'Automated testing', 'Release management'],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300">
              Comprehensive IT solutions designed to drive your business forward
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card group hover:border-primary-500 border-2 border-transparent"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-14 h-14 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <service.icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
                    <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
                  </div>
                </div>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="text-primary-600 font-semibold inline-flex items-center group-hover:gap-2 transition-all">
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:ml-0" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-green-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how our services can help achieve your goals
          </p>
          <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Request Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
