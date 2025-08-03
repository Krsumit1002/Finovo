import React from 'react';
import { motion } from 'framer-motion';

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const jobRoles = [
  {
    title: 'Frontend Developer',
    location: 'Remote',
    description: 'Work with React and modern frameworks to deliver a seamless user experience across all platforms.',
  },
  {
    title: 'Backend Engineer',
    location: 'Bangalore, India',
    description: 'Build scalable APIs and microservices using Node.js and Express. Experience with MongoDB is a plus.',
  },
  {
    title: 'Product Designer',
    location: 'Remote',
    description: 'Design intuitive user interfaces and craft beautiful digital experiences for our global users.',
  },
  {
    title: 'Marketing Associate',
    location: 'Mumbai, India',
    description: 'Help us grow Finovo’s presence by creating impactful campaigns and optimizing outreach strategies.',
  },
];

const Career = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={fadeIn}
      className="min-h-screen bg-gradient-to-br from-white to-green-100 px-6 py-12 text-gray-800"
    >
      <section className="text-center max-w-3xl mx-auto mb-16">
        <motion.h1 className="text-5xl font-bold text-green-700 mb-4">Careers at Finovo</motion.h1>
        <p className="text-lg text-gray-600">
          Join our team and help build the future of personal and business finance. Work remotely or from one of our modern global offices.
        </p>
      </section>

      <section className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
        {jobRoles.map((job, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition duration-300"
          >
            <h2 className="text-2xl font-bold text-green-700 mb-2">{job.title}</h2>
            <p className="text-sm text-gray-500 mb-3">{job.location}</p>
            <p className="text-gray-700 mb-4">{job.description}</p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition">
              Apply Now
            </button>
          </motion.div>
        ))}
      </section>

      <section className="text-center mt-20 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-4 text-green-800">Why Work at Finovo?</h2>
        <p className="text-lg mb-8 text-gray-700">
          We offer a collaborative environment, growth opportunities, remote flexibility, and a chance to make real impact in millions of lives.
        </p>
      </section>
    </motion.div>
  );
};

export default Career;
