/**
 * Header Component
 * Wedding title with gentle pulse animation
 */
import { motion } from 'framer-motion';
import { fadeSlideDown, pulseVariant } from '../animations/variants';

const Header = () => {
    return (
        <motion.div
            className="text-center mb-6 sm:mb-8"
            variants={fadeSlideDown}
        >
            {/* Top decorative element */}
            <motion.div className="text-3xl sm:text-4xl mb-3 opacity-80">
                ✦ ──── ✦
            </motion.div>

            {/* Main title with pulse animation */}
            <motion.h1
                className="font-display text-2xl sm:text-3xl md:text-4xl text-gray-800 tracking-wide"
                animate={pulseVariant.animate}
            >
                <span className="inline-block">💍</span>
                <span className="mx-3 sm:mx-4 shimmer-text">Wedding Invitation</span>
                <span className="inline-block">💍</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                className="font-body text-sm sm:text-base text-gray-500 mt-2 italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                Together with our families
            </motion.p>

            {/* Bottom decorative line */}
            <motion.div
                className="mt-4 flex items-center justify-center gap-2"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
            >
                <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-gold-400" />
                <span className="text-gold-500">❋</span>
                <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-gold-400" />
            </motion.div>
        </motion.div>
    );
};

export default Header;
