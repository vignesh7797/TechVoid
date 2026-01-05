'use client';

import { motion } from 'framer-motion';
import { Building2, Award, Target, Shield, Users, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { useTheme } from '@/contexts/ThemeContext';

export default function AboutCorporate() {
  const { t } = useTheme();

  const values = [
    { icon: Shield, title: t.about.values, description: t.about.valuesDesc },
    { icon: Award, title: 'Excellence', description: 'Committed to delivering outstanding results' },
    { icon: Users, title: 'Collaboration', description: 'Building strong partnerships with our clients' },
    { icon: TrendingUp, title: 'Growth', description: 'Continuously evolving and improving' },
  ];

  const stats = [
    { value: '500+', label: t.about.clients },
    { value: '1000+', label: t.about.projects },
    { value: '50+', label: t.about.team },
    { value: '15+', label: t.about.years },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section - Corporate */}
      <section className="relative py-32 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 rounded-full mb-6">
                <Building2 className="w-5 h-5 text-primary-600" />
                <span className="text-primary-600 dark:text-primary-400 font-semibold">{t.about.title}</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
                {t.about.heroTitle}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8">
                {t.about.heroSubtitle}
              </p>
              <a href="/contact" className="btn-primary">
                {t.nav.getStarted}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"
                alt="Corporate office"
                fill
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section - Corporate */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700"
              >
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision - Corporate */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 p-10 rounded-2xl shadow-lg"
            >
              <Target className="w-12 h-12 text-primary-600 mb-6" />
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                {t.about.mission}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {t.about.missionDesc}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-900 p-10 rounded-2xl shadow-lg"
            >
              <Award className="w-12 h-12 text-primary-600 mb-6" />
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                {t.about.vision}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {t.about.visionDesc}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section - Corporate */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              {t.about.values}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:shadow-lg transition-shadow"
                >
                  <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership Section - Corporate */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">
              {t.about.team}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              {t.about.teamDesc}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600">
                  <Image
                    src={`https://images.unsplash.com/photo-${1560250097 + i * 100}?w=400&h=400&fit=crop`}
                    alt="Team member"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">
                    Team Member
                  </h3>
                  <p className="text-primary-600 dark:text-primary-400 mb-3">Position</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Industry expert with years of experience
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Corporate */}
      <section className="py-20 bg-primary-600 dark:bg-primary-700">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              {t.about.ctaTitle}
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              {t.about.ctaSubtitle}
            </p>
            <a href="/contact" className="btn-secondary inline-block">
              {t.nav.contact}
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
