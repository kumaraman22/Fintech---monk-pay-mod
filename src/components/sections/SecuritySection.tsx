import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Server, CheckCircle, Award, Users, Globe, ShieldCheck, Fingerprint, Key, AlertTriangle } from 'lucide-react';

const securityFeatures = [
  {
    id: 1,
    title: 'Bank-Level Encryption',
    description: 'Your data is protected with 256-bit SSL encryption, the same standard used by major banks worldwide.',
    icon: Lock,
    color: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
    features: ['256-bit SSL encryption', 'End-to-end security', 'Real-time monitoring'],
    stats: { value: '256-bit', label: 'SSL Encryption' }
  },
  {
    id: 2,
    title: 'Biometric Authentication',
    description: 'Access your account with fingerprint, face ID, or voice recognition for maximum security.',
    icon: Fingerprint,
    color: 'from-purple-500 to-indigo-500',
    bgColor: 'bg-purple-50',
    features: ['Fingerprint unlock', 'Face ID support', 'Voice recognition'],
    stats: { value: '3', label: 'Auth Methods' }
  },
  {
    id: 3,
    title: 'Advanced Fraud Detection',
    description: 'AI-powered systems monitor every transaction 24/7 to detect and prevent fraudulent activities.',
    icon: Eye,
    color: 'from-emerald-500 to-green-500',
    bgColor: 'bg-emerald-50',
    features: ['AI fraud detection', '24/7 monitoring', 'Instant alerts'],
    stats: { value: '99.8%', label: 'Fraud Prevention' }
  },
  {
    id: 4,
    title: 'Secure Cloud Infrastructure',
    description: 'Data stored on enterprise-grade servers with multiple backup systems and disaster recovery.',
    icon: Server,
    color: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
    features: ['Enterprise servers', 'Multiple backups', 'Disaster recovery'],
    stats: { value: '99.99%', label: 'Uptime SLA' }
  }
];

const certifications = [
  {
    name: 'PCI DSS Compliant',
    icon: Award,
    description: 'Payment Card Industry Data Security Standard certified'
  },
  {
    name: 'ISO 27001',
    icon: ShieldCheck,
    description: 'Information Security Management System certified'
  },
  {
    name: 'SOC 2 Type II',
    icon: Key,
    description: 'Service Organization Control 2 compliance verified'
  },
  {
    name: 'GDPR Compliant',
    icon: Globe,
    description: 'General Data Protection Regulation compliant'
  }
];

const securityStats = [
  { value: '$2M', label: 'Security Insurance', icon: Shield },
  { value: '0', label: 'Data Breaches', icon: AlertTriangle },
  { value: '24/7', label: 'Security Monitoring', icon: Eye },
  { value: '5M+', label: 'Protected Users', icon: Users }
];

export const SecuritySection: React.FC = () => {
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
            <Shield className="w-4 h-4" />
            Enterprise-grade security
          </motion.div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight font-sans">
            Your money is{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              completely secure
            </span>
            <br className="hidden md:block" />
            with military-grade protection
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-sans">
            We use the same security standards as major banks and government institutions. 
            Your financial data is protected by multiple layers of advanced security.
          </p>
        </motion.div>

        {/* Security Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {securityFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <motion.div
                key={feature.id}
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
                  {/* Step Number */}
                  <motion.div
                    className={`absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.15 + 0.1,
                      ease: [0.04, 0.62, 0.23, 0.98]
                    }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <span className="text-white font-bold text-xl font-sans">0{feature.id}</span>
                  </motion.div>

                  {/* Icon */}
                  <div className={`w-16 h-16 ${feature.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className={`w-8 h-8 bg-gradient-to-br ${feature.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 font-sans">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed font-sans">
                        {feature.description}
                      </p>
                    </div>

                    {/* Features List */}
                    <div className="space-y-2">
                      {feature.features.map((item, featureIndex) => (
                        <motion.div
                          key={featureIndex}
                          className="flex items-center gap-3"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.15 + featureIndex * 0.1 + 0.3
                          }}
                          viewport={{ once: true }}
                        >
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700 font-medium font-sans">{item}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Visual Element */}
                    <div className="pt-4">
                      <div className="w-full h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center group-hover:from-blue-50 group-hover:to-purple-50 transition-all duration-300">
                        <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-full flex items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity duration-300`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Security Certifications */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="relative max-w-4xl mx-auto">
            <div className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 lg:p-12 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmMGY5ZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyIi8+PGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 font-sans">
                  Certified & Trusted by Industry Leaders
                </h3>
                <p className="text-gray-600 mb-8 font-sans">
                  We maintain the highest security certifications and compliance standards
                </p>
                
                {/* Certifications Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {certifications.map((cert, index) => {
                    const IconComponent = cert.icon;
                    return (
                      <motion.div
                        key={index}
                        className="group text-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                      >
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-200 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300">
                            <IconComponent className="w-6 h-6 text-blue-600" />
                          </div>
                          <h4 className="text-sm font-bold text-gray-900 mb-1 font-sans">{cert.name}</h4>
                          <p className="text-xs text-gray-600 leading-relaxed font-sans">{cert.description}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Security Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          {securityStats.map((stat, index) => {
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

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
        >
          <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center gap-3 mx-auto font-sans">
            Experience Secure Banking
            <Shield className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <p className="text-sm text-gray-500 mt-4 font-sans">
            Protected by enterprise security • Insured up to $2M • Zero liability guarantee
          </p>
        </motion.div>
      </div>
    </section>
  );
};