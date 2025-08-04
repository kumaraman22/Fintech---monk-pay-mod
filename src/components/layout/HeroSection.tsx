import React from "react";
import { motion } from "framer-motion";
import {
  Play,
  ArrowRight,
  Star,
  Users,
  TrendingUp,
  Shield,
} from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-20 pb-16 lg:pt-24 lg:pb-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute -top-40 -right-32 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-gradient-to-tr from-indigo-400/15 to-blue-600/15 rounded-full blur-3xl"></div>

        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 right-20 w-4 h-4 bg-blue-500/20 rounded-full"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-40 left-20 w-3 h-3 bg-purple-500/20 rounded-full"
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute top-40 left-20 w-5 h-5 bg-blue-500/20 rounded-full"
          animate={{ x: [10, -10, 10] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute bottom-40 right-40 w-2 h-2 bg-indigo-500/30 rounded-full"
          animate={{ y: [-5, 15, -5] }}
          transition={{ duration: 5, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <motion.div
            className="font-sans text-center lg:text-left space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <motion.div
              className="font-sans inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-2 text-sm font-medium text-blue-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <TrendingUp className="font-sans w-4 h-4" />
              #1 Payment Solution
            </motion.div>

            {/* Main headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Pay{" "}
                <span className="font-sans bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  fast
                </span>{" "}
                and{" "}
                <span className="font-sans bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  smarter
                </span>
                <br />
                from anywhere
              </h1>
            </motion.div>

            {/* Subtitle */}
            <motion.p
              className="font-sans text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0 mt-5 "
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Experience seamless payments with enterprise-grade security. Built
              for modern businesses who demand speed, reliability, and trust.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="font-sans flex flex-col sm:flex-row gap-2 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <button className="font-sans group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                Get Started Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="font-sans group bg-white/80 backdrop-blur-sm border border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2">
                <Play className="font-sans w-5 h-5" />
                Watch Demo
              </button>
            </motion.div>

            {/* App Download Buttons */}
            <motion.div
              className="font-sans flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <img
                src="/src/assets/Store download button (1).svg"
                alt="Download on App Store"
                className="h-14 hover:scale-105 transition-transform cursor-pointer"
              />
              <img
                src="/src/assets/Store download button.svg"
                alt="Get it on Google Play"
                className="h-14 hover:scale-105 transition-transform cursor-pointer"
              />
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start pt-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img
                    src="/src/assets/Avatar Image.svg"
                    alt="User 1"
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/src/assets/Avatar2.svg"
                    alt="User 1"
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="/src/assets/Avatar3.svg"
                    alt="User 1"
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                  />
                  <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center">
                    <Users className="font-sans w-4 h-4 text-gray-600" />
                  </div>
                </div>
                <div className="font-sans text-sm text-gray-600">
                  <span className="font-sans font-semibold text-gray-900">
                    2M+
                  </span>{" "}
                  active users
                </div>
              </div>
              <div className="font-sans flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="font-sans w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
                <span className="font-sans text-sm text-gray-600 ml-1">
                  4.9 • 12k reviews
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right content - Hero Image with animations */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10">
              {/* Main hero image */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4 }}
              >
                <img
                  src="/src/assets/Hero image.svg"
                  alt="Modern professional using Monks Pay"
                  className="w-full max-w-lg mx-auto relative z-1"
                />

                {/* Glowing effect behind image */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-3xl blur-3xl -z-10 scale-110"></div>
              </motion.div>

              {/* Floating payment notification card */}
              <motion.div
                className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-2xl border border-gray-100 flex items-center gap-3 min-w-[280px]"
                initial={{ opacity: 0, y: 50, rotate: -5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                whileHover={{ scale: 1.02, rotate: 1 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                  <ArrowRight className="font-sans w-6 h-6 text-white rotate-45" />
                </div>
                <div className="flex-1 ">
                  <p className="font-sans text-sm text-gray-500 font-medium">
                    Payment Received
                  </p>
                  <p className="font-sans text-lg font-bold text-gray-900">
                    + ₹15,000.00
                  </p>
                  <p className="font-sans text-xs text-gray-400">2 min ago</p>
                </div>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              </motion.div>

              {/* Floating security badge */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white rounded-xl p-3 shadow-xl border border-gray-100"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-2">
                  <Shield className="font-sans w-5 h-5 text-blue-600" />
                  <div className="font-sans text-xs">
                    <p className="font-sans font-semibold text-gray-900">
                      Bank-level
                    </p>
                    <p className="font-sans  text-gray-500">Security</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating transaction activity */}
              <motion.div
                className="absolute top-1/2 -right-8 bg-white rounded-xl p-3 shadow-lg border border-gray-100"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                <div className="font-sans text-center">
                  <p className="font-sans text-2xl font-bold text-blue-600">
                    2.7M+
                  </p>
                  <p className="font-sans text-xs text-gray-500">
                    Transactions
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
