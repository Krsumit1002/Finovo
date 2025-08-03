import React from 'react';
import { motion } from 'framer-motion';
import {Link} from 'react-router-dom'

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Company = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="font-semibold min-h-screen bg-gradient-to-br from-white to-gray-100 text-gray-900"
    >
      <section className="py-16 px-6 text-center">
        <motion.h1 className="text-5xl font-bold text-gray-800">About Finovo</motion.h1>
        <motion.p className="mt-4 text-lg max-w-3xl mx-auto">
          Finovo is on a mission to reshape how the world thinks about and manages money.
          We build tools that empower people and businesses across the globe.
        </motion.p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-gray-700">Our Story</h2>
          <p>
            Founded in 2023, Finovo started as a small idea in a garage and quickly grew into a global platform trusted by thousands of users.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-gray-700">Leadership</h2>
          <p>
            Led by visionary leaders with deep experience in finance and technology, Finovo values transparency, innovation, and people-first culture.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-gray-700">Careers</h2>
          <p>
            We’re always looking for talented, driven individuals to join our team. Explore open roles and help shape the future of fintech.
          </p>
        </motion.div>

        <motion.div className="bg-white shadow-xl rounded-xl p-6" whileHover={{ scale: 1.03 }}>
          <h2 className="text-2xl font-semibold mb-3 text-gray-700">Sustainability</h2>
          <p>
            Finovo is committed to environmental responsibility. Our operations are 100% carbon neutral and support eco-friendly partners.
          </p>
        </motion.div>
      </section>

      <section className="text-center py-16 bg-gray-200">
        <motion.h2 className="text-3xl font-bold mb-4">Join Us On Our Journey</motion.h2>
        <motion.p className="text-lg mb-6">Help us build the future of digital finance. Together.</motion.p>
        <Link to="/Career" className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-full hover:bg-gray-900">
          Explore Careers
        </Link>
      </section>
    </motion.div>
  );
};

export default Company;
