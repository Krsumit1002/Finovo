import React from 'react';
import { motion } from 'framer-motion';
import bgImage from '../assets/bgimage.webp';
import phoneImage from '../assets/Manphone.webp';
import tick from '../assets/tick.webp';
import placetwo from '../assets/placetwo.webp';
import {Link} from 'react-router-dom'

const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const Home = () => {
  return (
    <>
      <motion.div initial="hidden" animate="visible" variants={fadeIn} className="max-w-6xl mx-auto">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-10">
            <motion.h1 whileHover={{ scale: 1.05 }} className="text-3xl sm:text-2xl font-bold drop-shadow-md">Finovo</motion.h1>
            <div className="flex gap-4 sm:gap-8 font-semibold text-sm sm:text-base">
              <div className="flex gap-4 sm:gap-8 font-semibold text-sm sm:text-base">
              <Link to="/personal" className="hover:text-blue-500 transition">Personal</Link>
              <Link to="/business" className="hover:text-blue-500 transition">Business</Link>
              <Link to="/company" className="hover:text-blue-500 transition">Company</Link>
              </div>
            </div>
          </div>

          <div className="flex gap-4 items-center">
            <Link to="/login" className='font-semibold text-sm sm:text-base'>Log in</Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center mt-20 sm:mt-32 gap-6 px-4 text-center">
          <Link to="/company" className="font-semibold text-lg sm:text-xl">About us</Link>
          <motion.h1 variants={fadeIn} className="font-bold text-3xl sm:text-5xl lg:text-6xl leading-tight max-w-4xl drop-shadow-md">
            ONE APP FOR ALL THINGS MONEY
          </motion.h1>
          <p className="font-medium text-sm sm:text-base max-w-xl">
            From your everything spending to planning for your future, Finovo empowers your finances. All your cards, payments, and insights in one clean place.
          </p>
          <motion.button whileHover={{ scale: 1.05 }} className="bg-black text-white py-2 px-4 rounded-2xl text-sm sm:text-base transition-transform duration-300">
            Try Finovo Now
          </motion.button>
        </div>
      </motion.div>

      <div className="lg:max-w-6xl sm:mx-auto mt-32 px-4 max-w-xl mx-[3rem]">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {["1K+ Personal users", "200+ Business users", "150+ Countries and regions supported", "36 In-app currencies"].map((item, idx) => {
            const [number, ...desc] = item.split(' ');
            return (
              <motion.div
                key={idx}
                className="flex flex-col items-start bg-white/70 backdrop-blur-md border border-blue-100 shadow-2xl px-6 py-4 rounded-2xl"
                whileHover={{ scale: 1.05 }}
              >
                <h1 className="font-bold text-2xl text-blue-600">{number}</h1>
                <p className="font-semibold text-gray-700">{desc.join(' ')}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="h-[500px] bg-cover bg-center mt-[8rem] relative rounded-xl shadow-2xl overflow-hidden" style={{ backgroundImage: `url(${bgImage})` }}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
        <div className="relative z-10 text-white flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-4xl sm:text-5xl font-bold drop-shadow-lg">Your Money. Smarter.</h1>
          <p className="mt-4 max-w-xl">Track, manage, and grow — all in one app.</p>
        </div>
      </motion.div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="mx-auto mt-[8rem] max-w-6xl sm:max-w-4xl px-4">
        <h1 className="text-5xl font-bold text-center mb-8 drop-shadow-md">What we've Done</h1>
        <div className="flex flex-col sm:flex-row items-center gap-8">
          <div className="gap-5 max-w-4xl sm:max-w-xl">
            <h1 className="font-bold text-4xl pb-8 flex items-start sm:items-center justify-center sm:justify-start mt-6">2025</h1>
            {["Raised Series E funding of $1M to continue building the first global financial superapp.",
              "Launched Stays — book holidays directly from your Finovo App.",
              "Launched On-Demand Pay to access earned pay early."].map((text, idx) => (
              <div key={idx} className="flex flex-row gap-2 pb-4 font-semibold items-start">
                <div className="h-5 w-5 bg-no-repeat bg-contain bg-center" style={{ backgroundImage: `url(${tick})` }}></div>
                <p className="text-gray-800 max-w-sm">{text}</p>
              </div>
            ))}
          </div>

          <motion.div
            className="w-full h-[300px] sm:w-[300px] bg-no-repeat bg-contain bg-center rounded-2xl shadow-2xl"
            style={{ backgroundImage: `url(${phoneImage})` }}
            whileHover={{ scale: 1.05 }}
          ></motion.div>
        </div>
      </motion.div>

      <div className='flex gap-6 sm:justify-start lg:justify-center max-auto mb-10 mt-16'>
        <div className='flex flex-col gap-6'>
          <motion.div
            className="w-full h-[200px] sm:w-[300px] bg-no-repeat bg-contain bg-center hidden sm:block rounded-2xl shadow-xl"
            style={{ backgroundImage: `url(${placetwo})` }}
            whileHover={{ scale: 1.05 }}
          ></motion.div>
        </div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className='flex flex-col sm:items-start items-center justify-center max-w-4xl sm:max-w-xl space-y-4 p-4 rounded-xl shadow-xl bg-white'>
          <p className='text-green-800 font-semibold text-lg'>Careers</p>
          <p className='font-semibold text-3xl text-gray-800'>Explore roles at Finovo's office around the world</p>
          <Link to="/Career" className='text-blue-700 font-semibold hover:underline'>Explore roles</Link>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-20">
        <h2 className="text-center text-3xl lg:text-6xl sm:text-4xl font-bold mb-12">Our Journey</h2>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="relative flex items-center justify-between border-t-2 border-gray-300">
          {["Started", "Growth", "Funding", "Expansion", "Now"].map((step, index) => (
            <div key={index} className="flex flex-col items-center text-center w-1/5 relative -top-4">
              <motion.div whileHover={{ scale: 1.15 }} className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold shadow-xl">
                {index + 1}
              </motion.div>
              <p className="mt-2 text-sm font-medium text-gray-700">{step}</p>
              <span className="text-xs text-gray-500">{2020 + index}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} className="bg-black text-white w-full mt-20">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col items-start justify-center space-y-6">
          <p className="text-xl font-semibold text-gray-400">What are you waiting for?</p>
          <h1 className="text-3xl font-bold">Change the way you money</h1>
          <Link to="/LearnMore" className="bg-white text-black py-2 px-6 rounded-2xl text-sm hover:bg-gray-800 hover:text-white transition shadow-lg">Learn more</Link>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-wrap gap-10 sm:gap-6 justify-between">
  {/* Lifestyle */}
  <div className="min-w-[150px] flex-1">
    <h1 className="py-3 font-bold text-white">Lifestyle</h1>
    <p className="text-sm text-gray-400 py-1 opacity-50">Stays & Experience</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Shops</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Donations</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Insurance</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Security</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Security Bags</p>
  </div>

  {/* Accounts */}
  <div className="min-w-[150px] flex-1">
    <h1 className="py-3 font-bold text-white">Accounts</h1>
    <p className="text-sm text-gray-400 py-1 opacity-50">Joint Accounts</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Savings</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Pro for Freelance</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Parents & Guardians</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Portfolio</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Crypto</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Stocks</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Commodities</p>
  </div>

  {/* Help */}
  <div className="min-w-[150px] flex-1">
    <h1 className="py-3 font-bold text-white">Help</h1>
    <p className="text-sm text-gray-400 py-1 opacity-50">Customer Help</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">System Status</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Community</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Developers APIs</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Site Map</p>
  </div>

  {/* Daily Finances */}
  <div className="min-w-[150px] flex-1">
    <h1 className="py-3 font-bold text-white">Daily Finances</h1>
    <p className="text-sm text-gray-400 py-1 opacity-50">Cards</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Payments</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Link Accounts</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Budgeting & Analytics</p>
  </div>

  {/* Plans */}
  <div className="min-w-[150px] flex-1">
    <h1 className="py-3 font-bold text-white">Plans</h1>
    <p className="text-sm text-gray-400 py-1 opacity-50">Standard</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Plus</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Premium</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Metal</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Ultra</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Compare Plans</p>
  </div>

  {/* Company */}
  <div className="min-w-[150px] flex-1">
    <h1 className="py-3 font-bold text-white">Company</h1>
    <p className="text-sm text-gray-400 py-1 opacity-50">About Us</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Contact</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Culture</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Diversity & Inclusion</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Code of Conduct</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Sustainability</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Leadership</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Careers</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Working at Revolut</p>
    <p className="text-sm text-gray-400 py-1 opacity-50">Blog</p>
  </div>
        </div>

      </motion.div>
    </>
  );
};

export default Home;
