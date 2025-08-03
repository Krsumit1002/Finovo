import React from 'react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Business = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className=" font-semibold min-h-screen bg-gradient-to-br from-white to-blue-50 text-gray-800"
    >
      <section className="py-16 px-6 text-center">
        <motion.h1 className="text-5xl font-bold text-indigo-600">Finovo for Business</motion.h1>
        <motion.p className="mt-4 text-lg max-w-2xl mx-auto">
          Empower your team with modern financial tools designed to save time, reduce complexity, and increase productivity.
        </motion.p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-indigo-500">Payroll Automation</h2>
          <p>
            Automatically calculate and distribute salaries, deductions, and bonuses with full compliance and audit trails.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-indigo-500">Invoice Management</h2>
          <p>
            Track, send, and automate your business invoices with ease. Accept payments globally and integrate with accounting tools.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-indigo-500">Real-Time Expense Analytics</h2>
          <p>
            View visual reports and insights on where your money goes, helping you optimize spending and improve margins.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-indigo-500">Multi-Currency Wallet</h2>
          <p>
            Hold and pay in 30+ currencies. Get competitive exchange rates and manage global operations easily.
          </p>
        </motion.div>
      </section>

      <section className="text-center py-16 bg-indigo-100">
        <motion.h2 className="text-3xl font-bold mb-4">Let Finovo Power Your Business</motion.h2>
        <motion.p className="text-lg mb-6">Focus on scaling while we simplify your financial backend.</motion.p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700"
        >
          Start Now
        </motion.button>
      </section>
    </motion.div>
  );
};

export default Business;
