import React from 'react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Personal = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="font-semibold min-h-screen bg-gradient-to-b from-white to-green-100 text-gray-900"
    >
      <section className="py-16 px-6 text-center">
        <motion.h1 className="text-5xl font-bold text-green-700">Personal Finance Made Simple</motion.h1>
        <motion.p className="mt-4 text-lg max-w-2xl mx-auto">
          Manage your money smarter with Finovo — budget, save, invest, and spend all in one beautiful app.
        </motion.p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-green-600">Smart Budgeting</h2>
          <p>
            Set budgets across categories, track daily spend, and get real-time alerts. Never overspend again.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-green-600">Goal-Based Saving</h2>
          <p>
            Create custom savings vaults for vacations, gadgets, or emergencies — with auto-deposit options.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-green-600">Instant Transfers</h2>
          <p>
            Send money to friends and family in seconds. No fees, no hassle — just fast and secure.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-green-600">Track Subscriptions</h2>
          <p>
            See all your active subscriptions, get renewal alerts, and cancel with a tap from within the app.
          </p>
        </motion.div>
      </section>

      <section className="text-center py-16 bg-green-100">
        <motion.h2 className="text-3xl font-bold mb-4">Be in Control of Every Rupee</motion.h2>
        <motion.p className="text-lg mb-6">Finovo gives you the insights and tools to grow your wealth with confidence.</motion.p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-6 py-3 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700"
        >
          Get Started Now
        </motion.button>
      </section>
    </motion.div>
  );
};

export default Personal;
