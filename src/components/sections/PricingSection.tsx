import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Star, ArrowRight, Zap, Users, Building, Crown, CheckCircle, X } from 'lucide-react';

const pricingPlans = [
  {
    id: 1,
    name: 'Personal',
    description: 'Perfect for individuals and personal use',
    price: { monthly: 0, yearly: 0 },
    originalPrice: { monthly: 9, yearly: 99 },
    icon: Users,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    popular: false,
    features: [
      'Up to 10 transactions per month',
      'Basic payment processing',
      'Mobile app access',
      'Email support',
      'Standard security features',
      'Transaction history (3 months)'
    ],
    limitations: [
      'Limited international transfers',
      'No priority support'
    ]
  },
  {
    id: 2,
    name: 'Professional',
    description: 'Ideal for freelancers and small businesses',
    price: { monthly: 19, yearly: 190 },
    originalPrice: { monthly: 29, yearly: 290 },
    icon: Zap,
    color: 'from-purple-500 to-indigo-500',
    bgColor: 'bg-purple-50',
    popular: true,
    features: [
      'Unlimited transactions',
      'Advanced payment processing',
      'Mobile & web app access',
      'Priority email & chat support',
      'Enhanced security features',
      'Full transaction history',
      'International transfers',
      'Multi-currency support',
      'API access',
      'Custom payment links'
    ],
    limitations: []
  },
  {
    id: 3,
    name: 'Enterprise',
    description: 'For large organizations and teams',
    price: { monthly: 49, yearly: 490 },
    originalPrice: { monthly: 79, yearly: 790 },
    icon: Building,
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-50',
    popular: false,
    features: [
      'Everything in Professional',
      'Dedicated account manager',
      'White-label solutions',
      'Advanced analytics & reporting',
      'Team management tools',
      'Custom integrations',
      'SLA guarantee (99.9% uptime)',
      '24/7 phone support',
      'Custom security policies',
      'Bulk payment processing'
    ],
    limitations: []
  }
];

const additionalFeatures = [
  { name: 'Mobile App', personal: true, professional: true, enterprise: true },
  { name: 'Web Dashboard', personal: true, professional: true, enterprise: true },
  { name: 'Basic Support', personal: true, professional: false, enterprise: false },
  { name: 'Priority Support', personal: false, professional: true, enterprise: true },
  { name: '24/7 Phone Support', personal: false, professional: false, enterprise: true },
  { name: 'API Access', personal: false, professional: true, enterprise: true },
  { name: 'Custom Integrations', personal: false, professional: false, enterprise: true },
  { name: 'Analytics & Reporting', personal: false, professional: true, enterprise: true },
  { name: 'Team Management', personal: false, professional: false, enterprise: true },
  { name: 'White-label Solution', personal: false, professional: false, enterprise: true }
];

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Freelance Designer',
    plan: 'Professional',
    rating: 5,
    comment: 'Monks Pay has simplified my payment process completely. The international transfer feature is a game-changer!'
  },
  {
    name: 'Mike Chen',
    role: 'Startup Founder',
    plan: 'Enterprise',
    rating: 5,
    comment: 'The enterprise features and dedicated support have been invaluable for scaling our business operations.'
  }
];

export const PricingSection: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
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
            <Crown className="w-4 h-4" />
            Simple, transparent pricing
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight font-sans">
            Choose the{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              perfect plan
            </span>
            <br className="hidden md:block" />
            for your needs
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-sans">
            Start free and scale as you grow. All plans include our core features 
            with no hidden fees or setup costs.
          </p>

          {/* Billing Toggle */}
          <motion.div
            className="flex items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <span className={`text-sm font-medium ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'} font-sans`}>
              Monthly
            </span>
            <button
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-7 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-1 transition-all duration-300"
            >
              <div
                className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ${
                  billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${billingCycle === 'yearly' ? 'text-gray-900' : 'text-gray-500'} font-sans`}>
              Yearly
            </span>
            <span className="bg-gradient-to-r from-emerald-100 to-green-100 text-emerald-700 px-2 py-1 rounded-full text-xs font-medium font-sans">
              Save 20%
            </span>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {pricingPlans.map((plan, index) => {
            const IconComponent = plan.icon;
            const currentPrice = plan.price[billingCycle];
            const originalPrice = plan.originalPrice[billingCycle];
            
            return (
              <motion.div
                key={plan.id}
                className={`relative group ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.7, 
                  delay: index * 0.2,
                  ease: [0.04, 0.62, 0.23, 0.98]
                }}
                viewport={{ once: true, margin: "-50px" }}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    className="text-center items-center absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium font-sans z-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                    viewport={{ once: true }}
                  >
                    Most Popular
                  </motion.div>
                )}

                <div className={`relative bg-white rounded-3xl p-8 shadow-sm border-2 transition-all duration-500 group-hover:-translate-y-2 h-full ${
                  plan.popular 
                    ? 'border-purple-200 hover:shadow-2xl hover:shadow-purple-500/20 hover:border-purple-300' 
                    : 'border-gray-200 hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-200'
                }`}>
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <div className={`w-16 h-16 ${plan.bgColor} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <div className={`w-8 h-8 bg-gradient-to-br ${plan.color} rounded-lg flex items-center justify-center`}>
                        <IconComponent className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 font-sans">{plan.name}</h3>
                    <p className="text-gray-600 text-sm font-sans">{plan.description}</p>
                  </div>

                  {/* Pricing */}
                  <div className="text-center mb-8">
                    <div className="flex items-baseline justify-center gap-2 mb-2">
                      {currentPrice === 0 ? (
                        <span className="text-4xl font-bold text-gray-900 font-sans">Free</span>
                      ) : (
                        <>
                          <span className="text-4xl font-bold text-gray-900 font-sans">${currentPrice}</span>
                          <span className="text-gray-500 font-sans">/{billingCycle === 'monthly' ? 'month' : 'year'}</span>
                        </>
                      )}
                    </div>
                    {currentPrice > 0 && billingCycle === 'yearly' && (
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-sm text-gray-400 line-through font-sans">${originalPrice}</span>
                        <span className="text-sm text-emerald-600 font-medium font-sans">Save 20%</span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.2 + featureIndex * 0.05 + 0.3
                        }}
                        viewport={{ once: true }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700 font-sans">{feature}</span>
                      </motion.div>
                    ))}
                    
                    {plan.limitations.map((limitation, limitIndex) => (
                      <motion.div
                        key={`limit-${limitIndex}`}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ 
                          duration: 0.5, 
                          delay: index * 0.2 + (plan.features.length + limitIndex) * 0.05 + 0.3
                        }}
                        viewport={{ once: true }}
                      >
                        <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-500 font-sans">{limitation}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button className={`w-full py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2 font-sans ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-2xl hover:shadow-purple-500/25 transform hover:scale-105'
                      : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105'
                  }`}>
                    {currentPrice === 0 ? 'Start Free' : 'Get Started'}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {currentPrice === 0 && (
                    <p className="text-center text-xs text-gray-500 mt-3 font-sans">
                      No credit card required
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Feature Comparison Table */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-sans">
              Compare All Features
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto font-sans">
              See exactly what's included in each plan to make the best choice for your needs
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-50 to-purple-50">
                  <tr>
                    <th className="text-left py-4 px-6 font-semibold text-gray-900 font-sans">Features</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-900 font-sans">Personal</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-900 font-sans">Professional</th>
                    <th className="text-center py-4 px-6 font-semibold text-gray-900 font-sans">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {additionalFeatures.map((feature, index) => (
                    <tr key={index} className="border-t border-gray-100">
                      <td className="py-4 px-6 text-gray-700 font-sans">{feature.name}</td>
                      <td className="py-4 px-6 text-center">
                        {feature.personal ? (
                          <Check className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 mx-auto" />
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {feature.professional ? (
                          <Check className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 mx-auto" />
                        )}
                      </td>
                      <td className="py-4 px-6 text-center">
                        {feature.enterprise ? (
                          <Check className="w-5 h-5 text-green-500 mx-auto" />
                        ) : (
                          <X className="w-5 h-5 text-gray-300 mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Customer Testimonials */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmMGY5ZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIi8+PGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 font-sans">
                  Loved by thousands of users worldwide
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
                      <div className="flex items-center gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                      </div>
                      <p className="text-gray-700 mb-4 font-sans italic">"{testimonial.comment}"</p>
                      <div>
                        <div className="font-semibold text-gray-900 font-sans">{testimonial.name}</div>
                        <div className="text-sm text-gray-600 font-sans">{testimonial.role} • {testimonial.plan} Plan</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          viewport={{ once: true }}
        >
          <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto font-sans">
            Start Your Free Trial
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="text-sm text-gray-500 mt-4 font-sans">
            14-day free trial • No credit card required • Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
};