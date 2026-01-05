'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
      {/* Hero - Creative */}
      <section className="relative py-32 overflow-hidden">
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
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-6xl mb-6"
            >
              💬
            </motion.div>
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
              Get in <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300">
              Let's discuss how we can help transform your business
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section - Creative */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <h2 className="text-4xl font-bold font-heading mb-6">
                <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text text-transparent">
                  Contact Information
                </span>
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
                Reach out to us through any of these channels, and we'll get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-3xl shadow-xl"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email 💌</h3>
                    <a href="mailto:info@techvoid.com" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors">
                      info@techvoid.com
                    </a>
                    <br />
                    <a href="mailto:support@techvoid.com" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors">
                      support@techvoid.com
                    </a>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-3xl shadow-xl"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone 📞</h3>
                    <a href="tel:+1234567890" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors">
                      +1 (234) 567-890
                    </a>
                    <p className="text-sm text-gray-500 mt-1">Mon-Fri 9am-6pm PST</p>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start space-x-4 p-6 bg-white dark:bg-gray-800 rounded-3xl shadow-xl"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-purple-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Office 🏢</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      123 Tech Street<br />
                      Silicon Valley, CA 94025<br />
                      United States
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 h-64 bg-gradient-to-br from-purple-100 via-pink-100 to-orange-100 dark:from-gray-800 dark:via-purple-900/20 dark:to-gray-800 rounded-3xl shadow-xl overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-purple-500">
                  <MapPin className="w-12 h-12" />
                </div>
              </div>
            </motion.div>

            {/* Contact Form - Creative */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8"
            >
              <div className="text-4xl mb-6 text-center">✉️</div>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-bold mb-2 text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                      First Name ✨
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      className="w-full px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-900 border-2 border-purple-200 dark:border-purple-800 rounded-2xl text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-bold mb-2 text-transparent bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text">
                      Last Name 🌟
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      className="w-full px-4 py-3 bg-gradient-to-r from-pink-50 to-orange-50 dark:from-gray-900 dark:to-gray-900 border-2 border-pink-200 dark:border-pink-800 rounded-2xl text-gray-900 dark:text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-bold mb-2 text-transparent bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text">
                    Email Magic 🎯
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-gradient-to-r from-orange-50 to-purple-50 dark:from-gray-900 dark:to-gray-900 border-2 border-orange-200 dark:border-orange-800 rounded-2xl text-gray-900 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-bold mb-2 text-transparent bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text">
                    Phone 📞
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-900 border-2 border-purple-200 dark:border-purple-800 rounded-2xl text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block text-sm font-bold mb-2 text-transparent bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text">
                    Company 🏢
                  </label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 bg-gradient-to-r from-pink-50 to-orange-50 dark:from-gray-900 dark:to-gray-900 border-2 border-pink-200 dark:border-pink-800 rounded-2xl text-gray-900 dark:text-white focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-bold mb-2 text-transparent bg-gradient-to-r from-orange-500 to-purple-600 bg-clip-text">
                    Service Interested In 🚀
                  </label>
                  <select
                    id="service"
                    className="w-full px-4 py-3 bg-gradient-to-r from-orange-50 to-purple-50 dark:from-gray-900 dark:to-gray-900 border-2 border-orange-200 dark:border-orange-800 rounded-2xl text-gray-900 dark:text-white focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all"
                  >
                    <option>Select a service</option>
                    <option>Cloud Solutions</option>
                    <option>Cybersecurity</option>
                    <option>Custom Development</option>
                    <option>Data Analytics</option>
                    <option>Digital Transformation</option>
                    <option>AI & Machine Learning</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold mb-2 text-transparent bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 bg-clip-text">
                    Your Amazing Message 💭
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-gray-900 dark:to-gray-900 border-2 border-purple-200 dark:border-purple-800 rounded-2xl text-gray-900 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all resize-none"
                    required
                  />
                </div>

                <motion.button 
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit" 
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 text-white rounded-3xl font-bold flex items-center justify-center gap-2 shadow-xl hover:shadow-2xl transition-all"
                >
                  Send Message 🎉
                  <Send className="w-5 h-5" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
