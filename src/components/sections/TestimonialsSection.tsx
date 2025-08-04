import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ArrowRight, Users, TrendingUp, Heart, CheckCircle } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'Freelance Designer',
    company: 'Creative Studio',
    plan: 'Professional',
    rating: 5,
    avatar: 'SJ',
    quote: 'Monks Pay has completely transformed how I handle client payments. The international transfer feature is incredibly fast and the fees are so much lower than my previous solution.',
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    stats: { label: 'Time Saved', value: '15hrs/week' }
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Startup Founder',
    company: 'TechFlow Inc.',
    plan: 'Enterprise',
    rating: 5,
    avatar: 'MC',
    quote: 'The enterprise features and dedicated support have been invaluable for scaling our business. Our transaction volume has grown 300% and Monks Pay handles it seamlessly.',
    color: 'from-purple-500 to-indigo-500',
    bgColor: 'bg-purple-50',
    stats: { label: 'Growth', value: '300%' }
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'E-commerce Owner',
    company: 'Fashion Forward',
    plan: 'Professional',
    rating: 5,
    avatar: 'ER',
    quote: 'Customer checkout experience improved dramatically after switching to Monks Pay. The mobile integration is flawless and our conversion rates have increased significantly.',
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-50',
    stats: { label: 'Conversion', value: '+45%' }
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Digital Marketer',
    company: 'Growth Agency',
    plan: 'Professional',
    rating: 5,
    avatar: 'DK',
    quote: 'Managing payments for multiple clients was a nightmare before Monks Pay. Now everything is organized, automated, and I can focus on what I do best - growing businesses.',
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    stats: { label: 'Clients', value: '50+' }
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    role: 'Consultant',
    company: 'Strategic Solutions',
    plan: 'Personal',
    rating: 5,
    avatar: 'LT',
    quote: 'Even the free plan offers incredible value. The security features give me peace of mind, and upgrading to Professional was seamless when my business grew.',
    color: 'from-pink-500 to-rose-500',
    bgColor: 'bg-pink-50',
    stats: { label: 'Security', value: '100%' }
  },
  {
    id: 6,
    name: 'James Wilson',
    role: 'Restaurant Owner',
    company: 'Urban Bistro',
    plan: 'Professional',
    rating: 5,
    avatar: 'JW',
    quote: 'Our customers love the quick payment options and we love the detailed analytics. Monks Pay helped us understand our payment patterns and optimize our cash flow.',
    color: 'from-teal-500 to-cyan-500',
    bgColor: 'bg-teal-50',
    stats: { label: 'Analytics', value: 'Detailed' }
  }
];

const overallStats = [
  { value: '50K+', label: 'Happy Customers', icon: Users },
  { value: '4.9/5', label: 'Average Rating', icon: Star },
  { value: '99.8%', label: 'Satisfaction Rate', icon: Heart },
  { value: '24/7', label: 'Support Available', icon: CheckCircle }
];

const companyLogos = [
  { name: 'TechFlow', width: 'w-24' },
  { name: 'Creative Studio', width: 'w-28' },
  { name: 'Fashion Forward', width: 'w-32' },
  { name: 'Growth Agency', width: 'w-32' },
  { name: 'Strategic Solutions', width: 'w-35' },
  { name: 'Urban Bistro', width: 'w-24' }
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-32 h-32 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-48 h-48 bg-purple-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-indigo-100/30 to-purple-100/30 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 font-sans"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Heart className="w-4 h-4" />
            Loved by thousands
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight font-sans">
            What our{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              customers say
            </span>
            <br className="hidden md:block" />
            about Monks Pay
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-sans">
            Join thousands of satisfied customers who trust Monks Pay for their payment needs. 
            See why businesses of all sizes choose us.
          </p>
        </motion.div>

        {/* Overall Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {overallStats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={index}
                className="text-center group"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <IconComponent className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-sans">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium font-sans">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              className="relative group"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.7, 
                delay: index * 0.15,
                ease: [0.04, 0.62, 0.23, 0.98]
              }}
              viewport={{ once: true, margin: "-50px" }}
            >
              <div className="relative bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 group-hover:-translate-y-2 h-full">
                {/* Quote Icon */}
                <motion.div
                  className={`absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br ${testimonial.color} rounded-xl flex items-center justify-center shadow-lg`}
                  initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.15 + 0.2,
                    ease: [0.04, 0.62, 0.23, 0.98]
                  }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <Quote className="w-6 h-6 text-white" />
                </motion.div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.15 + i * 0.05 + 0.4 }}
                      viewport={{ once: true }}
                    >
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    </motion.div>
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-gray-700 mb-6 leading-relaxed font-sans italic">
                  "{testimonial.quote}"
                </blockquote>

                {/* Stats Badge */}
                <div className={`inline-flex items-center gap-2 ${testimonial.bgColor} px-3 py-2 rounded-full mb-6`}>
                  <TrendingUp className={`w-4 h-4 bg-gradient-to-r ${testimonial.color} bg-clip-text text-transparent`} />
                  <span className="text-sm font-medium text-gray-700 font-sans">
                    {testimonial.stats.label}: {testimonial.stats.value}
                  </span>
                </div>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${testimonial.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white font-bold text-sm font-sans">{testimonial.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 font-sans">{testimonial.name}</div>
                    <div className="text-sm text-gray-600 font-sans">{testimonial.role}</div>
                    <div className="text-xs text-gray-500 font-sans">{testimonial.company} • {testimonial.plan} Plan</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Company Logos Section */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="relative max-w-5xl mx-auto">
            <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmMGY5ZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIi8+PGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 font-sans">
                  Trusted by leading companies worldwide
                </h3>
                <p className="text-gray-600 mb-8 font-sans">
                  From startups to enterprises, businesses choose Monks Pay for reliable payments
                </p>
                
                {/* Company Logo Placeholders */}
                <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12">
                  {companyLogos.map((company, index) => (
                    <motion.div
                      key={index}
                      className={`${company.width} h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-xl flex items-center justify-center opacity-60 hover:opacity-80 transition-opacity duration-300`}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 0.6, scale: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ opacity: 0.8, scale: 1.05 }}
                    >
                      <span className="text-xs font-medium text-gray-600 font-sans">{company.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Social Proof Numbers */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-200">
              <div className="text-center pb-8 md:pb-0">
                <div className="text-4xl font-bold text-gray-900 mb-2 font-sans">$2.5B+</div>
                <div className="text-gray-600 font-sans">Processed Volume</div>
              </div>
              <div className="text-center py-8 md:py-0">
                <div className="text-4xl font-bold text-gray-900 mb-2 font-sans">180+</div>
                <div className="text-gray-600 font-sans">Countries Supported</div>
              </div>
              <div className="text-center pt-8 md:pt-0">
                <div className="text-4xl font-bold text-gray-900 mb-2 font-sans">99.9%</div>
                <div className="text-gray-600 font-sans">Uptime Guarantee</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          viewport={{ once: true }}
        >
          <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto font-sans">
            Join Happy Customers
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-sm text-gray-500 mt-4 font-sans">
            Start your free trial today • No setup fees • 30-day money-back guarantee
          </p>
        </motion.div>
      </div>
    </section>
  );
};