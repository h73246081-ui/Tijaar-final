import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/hero/Hero';
import AllCategory from '../components/allcategory/AllCategory';
import TopCategoryProducts from '../components/topcategoryproducts/TopCategoryProducts';
import FeaturedListings from '../components/home/featured/FeaturedListings';
import RecentlyAdded from '../components/home/recent/RecentlyAdded';
import StatsCounter from '../components/home/stats/StatsCounter';
import Testimonials from '../components/home/testimonials/Testimonials';
import AppDownload from '../components/home/appdownload/AppDownload';
import Newsletter from '../components/home/newsletter/Newsletter';
import DealsSlider from '../components/home/deals/DealsSlider';
import BrandsSlider from '../components/home/brands/BrandsSlider';
import { subCategories } from '../data/Subcategories';

// Animation variants
const fadeInUp = {
  hidden: { 
    opacity: 0, 
    y: 60 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { 
    opacity: 0, 
    scale: 0.9 
  },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const slideInLeft = {
  hidden: { 
    opacity: 0, 
    x: -100 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const slideInRight = {
  hidden: { 
    opacity: 0, 
    x: 100 
  },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const Home = () => {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={staggerContainer}
      className="overflow-hidden"
    >
      {/* Hero Section - Scale in animation */}
      <motion.div variants={scaleIn}>
        <Hero />
      </motion.div>

      {/* Featured Brands & Vendors */}
      <motion.div
        variants={fadeInUp}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <BrandsSlider />
      </motion.div>

      {/* Flash Deals */}
      <motion.div
        variants={fadeInUp}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <DealsSlider />
      </motion.div>

      {/* Best Sellers This Week */}
      <motion.div
        variants={fadeInUp}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <FeaturedListings />
      </motion.div>

      {/* Category Directory */}
      <motion.div
        variants={fadeInUp}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <AllCategory />
      </motion.div>

      {/* Electronics Highlights */}
      <motion.div
        variants={scaleIn}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <TopCategoryProducts
          categoryName="Electronics"
          products={subCategories.Electronics.products}
        />
      </motion.div>

      {/* Fashion Highlights */}
      <motion.div
        variants={slideInRight}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <TopCategoryProducts
          categoryName="Fashion"
          products={subCategories.Family.products}
        />
      </motion.div>

      {/* Home & Living Highlights */}
      <motion.div
        variants={fadeInUp}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <TopCategoryProducts
          categoryName="Home & Living"
          products={subCategories.Furniture.products}
        />
      </motion.div>

      {/* New Arrivals */}
      <motion.div
        variants={fadeInUp}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <RecentlyAdded />
      </motion.div>

      {/* Trust & Buyer Protection */}
      <motion.div
        variants={scaleIn}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <StatsCounter />
      </motion.div>

      {/* Testimonials - Social proof */}
      <motion.div
        variants={scaleIn}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <Testimonials />
      </motion.div>

      {/* App Download CTA */}
      <motion.div
        variants={slideInLeft}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <AppDownload />
      </motion.div>

      {/* Newsletter Signup - Lead capture */}
      <motion.div
        variants={fadeInUp}
        viewport={{ once: true, amount: 0.2 }}
        whileInView="visible"
        initial="hidden"
      >
        <Newsletter />
      </motion.div>
    </motion.div>
  );
};

export default Home;
