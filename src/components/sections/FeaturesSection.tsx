import React from 'react';
import { ShieldCheck, Wallet, Zap, BadgeDollarSign, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    id: 1,
    title: 'Instant Payments',
    description: 'Lightning-fast transaction processing with real-time settlement across all major payment networks worldwide.',
    icon: Zap,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    stats: '< 3 seconds',
    benefit: 'Average transaction time'
  },
  {
    id: 2,
    title: 'No Hidden Fees',
    description: 'Complete transparency with our straightforward pricing model. What you see is exactly what you pay.',
    icon: BadgeDollarSign,
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-50',
    stats: '0.5%',
    benefit: 'Transaction fee only'
  },
  {
    id: 3,
    title: 'Digital Wallet',
    description: 'Secure, intelligent wallet technology with multi-currency support and instant fund management.',
    icon: Wallet,
    color: 'from-purple-500 to-indigo-500',
    bgColor: 'bg-purple-50',
    stats: '256-bit',
    benefit: 'Military-grade encryption'
  },
  {
    id: 4,
    title: 'Secure Transactions',
    description: 'Bank-level security with advanced fraud detection, real-time monitoring, and instant alerts.',
    icon: ShieldCheck,
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    stats: '99.9%',
    benefit: 'Fraud prevention rate'
  },
];

const trustLogos = [
  { name: 'Visa', logo: '/src/assets/visa.png' },
  { name: 'Mastercard', logo: '/src/assets/Mastercard.png' },
  { name: 'PayPal', logo: '/src/assets/paypal.png' },
  { name: 'Stripe', logo: '/src/assets/Stripe.png' },
  { name: 'Apple Pay', logo: '/src/assets/Amazon_Pay.png' },
  { name: 'Google Pay', logo: '/src/assets/Google_Pay.png' },
];

export const FeaturesSection: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.04, 0.62, 0.23, 0.98]
      }
    }
  };

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-200/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 font-sans"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <CheckCircle className="w-4 h-4" />
            Trusted by 2M+ users worldwide
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight font-sans">
            Why choose{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Monks Pay
            </span>{' '}
            for<br className="hidden md:block" />
            effortless payments?
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-sans">
            Experience the next generation of payment technology designed for businesses who demand 
            speed, security, and seamless integration.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.id}
                className="group relative"
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-3xl transition-opacity duration-300`}></div>
                
                <div className="relative bg-white rounded-3xl p-8 shadow-sm border border-gray-200 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 h-full">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`w-8 h-8 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 font-sans">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed text-sm font-sans">
                      {feature.description}
                    </p>

                    {/* Stats */}
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`text-2xl font-bold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent font-sans`}>
                            {feature.stats}
                          </p>
                          <p className="text-xs text-gray-500 font-medium font-sans">
                            {feature.benefit}
                          </p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-blue-500 group-hover:translate-x-1 transition-all duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Trust Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-medium text-gray-500 mb-8 uppercase tracking-wider font-sans">
            Trusted by leading payment networks
          </p>
          
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center opacity-60 hover:opacity-80 transition-opacity duration-300">
            {trustLogos.map((logo, logoIndex) => (
              <motion.div
                key={logo.name}
                className="flex items-center justify-center h-12"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: logoIndex * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
              >
                {/* Placeholder for actual logos */}
                <div className="w-full h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-400 font-sans">{logo.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center gap-2 mx-auto font-sans">
            Explore All Features
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};


////////////////////// {My Codes}

// import React from 'react';
// import { ShieldCheck, Wallet, Zap, BadgeDollarSign } from 'lucide-react';
// import { motion } from 'framer-motion';

// const features = [
//   {
//     title: 'Instant Payments',
//     description: 'Fast transaction processing with zero delays across all networks.',
//     icon: <Zap className="h-6 w-6 text-primary-600" />,
//   },
//   {
//     title: 'No Hidden Fees',
//     description: 'Our transparent pricing ensures you know what you pay for.',
//     icon: <BadgeDollarSign className="h-6 w-6 text-primary-600" />,
//   },
//   {
//     title: 'Digital Wallet',
//     description: 'Store and manage funds securely in your smart wallet.',
//     icon: <Wallet className="h-6 w-6 text-primary-600" />,
//   },
//   {
//     title: 'Secure Transactions',
//     description: 'Advanced encryption and fraud monitoring built-in.',
//     icon: <ShieldCheck className="h-6 w-6 text-primary-600" />,
//   },
// ];

// export const FeaturesSection: React.FC = () => {
//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 text-center">
//         <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-sans">
//           Why choose <span className="text-primary-600">Monks Pay</span> for effortless payments?
//         </h2>
//         <p className="text-gray-600 max-w-2xl mx-auto mb-12 font-sans">
//           Smart payment solutions designed for scale, security, and simplicity.
//         </p>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
//           {features.map((feature, index) => (
//             <motion.div
//               key={index}
//               className="bg-gray-50 rounded-2xl p-6 shadow hover:shadow-md transition-all border border-gray-100"
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.4, delay: index * 0.1 }}
//               viewport={{ once: true }}
//             >
//               <div className="mb-4">{feature.icon}</div>
//               <h3 className="text-lg font-semibold text-gray-900 mb-2 font-sans">{feature.title}</h3>
//               <p className="text-sm text-gray-600 font-sans">{feature.description}</p>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };
