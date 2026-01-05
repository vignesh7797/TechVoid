'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';

export default function SolutionsPage() {
  const solutions = [
    {
      title: 'Global E-Commerce Platform Migration',
      category: 'Cloud Migration',
      client: 'RetailCorp International',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      desc: 'Migrated legacy e-commerce platform to AWS, reducing costs by 40% and improving performance by 300%.',
      results: ['40% cost reduction', '300% faster load times', '99.99% uptime achieved'],
    },
    {
      title: 'Healthcare Data Analytics System',
      category: 'Data & AI',
      client: 'MediTech Solutions',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop',
      desc: 'Developed AI-powered analytics platform for patient data insights and predictive care.',
      results: ['50% faster diagnosis', '30% cost savings', 'HIPAA compliant'],
    },
    {
      title: 'Banking Cybersecurity Overhaul',
      category: 'Security',
      client: 'SecureBank Group',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop',
      desc: 'Implemented comprehensive security framework protecting 5M+ customer accounts.',
      results: ['Zero breaches', 'PCI DSS certified', 'Real-time threat detection'],
    },
    {
      title: 'Manufacturing IoT Integration',
      category: 'Digital Transformation',
      client: 'AutoMake Industries',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop',
      desc: 'Connected 500+ machines for real-time monitoring and predictive maintenance.',
      results: ['25% productivity increase', '60% less downtime', '$2M annual savings'],
    },
    {
      title: 'FinTech Mobile App Development',
      category: 'Custom Development',
      client: 'PayFlow Inc',
      image: 'https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&h=600&fit=crop',
      desc: 'Built secure mobile payment app serving 1M+ users with real-time transactions.',
      results: ['1M+ downloads', '4.8★ rating', 'PCI compliant'],
    },
    {
      title: 'Enterprise DevOps Transformation',
      category: 'DevOps',
      client: 'TechGiant Corp',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&h=600&fit=crop',
      desc: 'Automated deployment pipeline reducing release time from weeks to hours.',
      results: ['95% faster releases', '70% fewer bugs', 'CI/CD adoption'],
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
              Our <span className="gradient-text">Solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300">
              Real results from real projects. See how we've helped businesses transform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card group cursor-pointer overflow-hidden p-0"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={solution.image}
                    alt={solution.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full">
                      {solution.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-600 transition-colors">
                    {solution.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                    {solution.client}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {solution.desc}
                  </p>

                  <div className="space-y-2 mb-4">
                    {solution.results.map((result, idx) => (
                      <div key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                        <div className="w-1.5 h-1.5 bg-primary-600 rounded-full mr-2" />
                        {result}
                      </div>
                    ))}
                  </div>

                  <button className="text-primary-600 font-semibold inline-flex items-center group-hover:gap-2 transition-all">
                    View Case Study
                    <ExternalLink className="w-4 h-4 ml-1 group-hover:ml-0" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-green-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
            Ready to Start Your Success Story?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's create a solution tailored to your unique challenges
          </p>
          <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
            Discuss Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
