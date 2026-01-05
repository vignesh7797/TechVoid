'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';

export default function BlogPage() {
  const posts = [
    {
      title: 'The Future of Cloud Computing in 2026',
      excerpt: 'Exploring emerging trends in cloud technology and what they mean for businesses.',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=600&fit=crop',
      author: 'John Smith',
      date: 'Jan 3, 2026',
      readTime: '5 min read',
      category: 'Cloud',
    },
    {
      title: 'AI-Powered Cybersecurity: A Game Changer',
      excerpt: 'How artificial intelligence is revolutionizing threat detection and response.',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=600&fit=crop',
      author: 'Sarah Johnson',
      date: 'Dec 28, 2025',
      readTime: '7 min read',
      category: 'Security',
    },
    {
      title: 'DevOps Best Practices for 2026',
      excerpt: 'Essential strategies for streamlining your development and operations.',
      image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=600&fit=crop',
      author: 'Michael Chen',
      date: 'Dec 25, 2025',
      readTime: '6 min read',
      category: 'DevOps',
    },
    {
      title: 'Building Scalable Microservices Architecture',
      excerpt: 'A comprehensive guide to designing and implementing microservices.',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=600&fit=crop',
      author: 'Emily Rodriguez',
      date: 'Dec 20, 2025',
      readTime: '8 min read',
      category: 'Development',
    },
    {
      title: 'Data Analytics: Turning Insights into Action',
      excerpt: 'How to leverage data analytics for better business decisions.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      author: 'David Kim',
      date: 'Dec 15, 2025',
      readTime: '5 min read',
      category: 'Analytics',
    },
    {
      title: 'Digital Transformation Success Stories',
      excerpt: 'Real-world examples of companies that got digital transformation right.',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&h=600&fit=crop',
      author: 'Lisa Anderson',
      date: 'Dec 10, 2025',
      readTime: '6 min read',
      category: 'Digital Transformation',
    },
  ];

  return (
    <div className="min-h-screen pt-20 bg-gray-900">
      {/* Hero - Futuristic */}
      <section className="relative py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzE2YTM0YSIgc3Ryb2tlLXdpZHRoPSIwLjUiIG9wYWNpdHk9IjAuMiIvPjwvZz48L3N2Zz4=')] opacity-30"></div>
        
        {/* Animated particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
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

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 text-white">
              Tech <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300">
              Expert insights, industry trends, and technical guides from the TechVoid team
            </p>
          </motion.div>
        </div>
      </section>

      {/* Blog Grid - Futuristic */}
      <section className="py-20 bg-gray-900">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer overflow-hidden p-0 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl hover:border-primary-500/50 hover:shadow-2xl transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {post.date}
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-500">
                      <Clock className="w-4 h-4 mr-1" />
                      {post.readTime}
                    </div>
                    <Link href="#" className="text-primary-600 font-semibold inline-flex items-center group-hover:gap-2 transition-all">
                      Read More
                      <ArrowRight className="w-4 h-4 ml-1 group-hover:ml-0" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="btn-outline">
              Load More Articles
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
