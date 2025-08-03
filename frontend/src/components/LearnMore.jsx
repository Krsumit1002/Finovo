import React from 'react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const LearnMore = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="min-h-screen bg-gradient-to-b from-white to-blue-100 px-6 py-10 text-gray-800"
    >
      <section className="text-center max-w-4xl mx-auto mb-16">
        <motion.h1 className="text-5xl font-bold text-blue-700">Discover Finovo</motion.h1>
        <motion.p className="mt-4 text-lg">
          Everything you need to take control of your finances — all in one app. Whether you're saving, spending, or investing, Finovo is your intelligent financial partner.
        </motion.p>
      </section>

      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div className="bg-white p-6 rounded-xl shadow-xl" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Real-Time Insights</h2>
          <p>Track all your accounts in one place and get detailed analytics on your spending and savings. See where your money goes and how to optimize it.</p>
        </motion.div>

        <motion.div className="bg-white p-6 rounded-xl shadow-xl" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Automated Budgeting</h2>
          <p>Smart suggestions help you stay on top of bills, subscriptions, and unexpected expenses. Get reminders, set limits, and watch your money grow.</p>
        </motion.div>

        <motion.div className="bg-white p-6 rounded-xl shadow-xl" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Bank-Grade Security</h2>
          <p>We use top-level encryption and multi-factor authentication to keep your financial data safe and secure at all times.</p>
        </motion.div>

        <motion.div className="bg-white p-6 rounded-xl shadow-xl" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">Smart Goals</h2>
          <p>Create personal goals like saving for a trip, buying a gadget, or building an emergency fund. We help you reach them with automation and discipline.</p>
        </motion.div>
      </section>

      <section className="text-center mt-20">
        <motion.h2 className="text-3xl font-bold text-blue-800 mb-4">Join Millions Who Trust Finovo</motion.h2>
        <p className="text-lg mb-6">From students to professionals, Finovo is empowering users to take charge of their financial future.</p>
      </section>
    </motion.div>
  );
};

export default LearnMore;
