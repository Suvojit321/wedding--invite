/**
 * CoupleNames Component
 * Displays couple names with scale + spring animation
 */
import { motion } from 'framer-motion';
import { scaleSpring, heartBeat } from '../animations/variants';

const CoupleNames = ({ groomName = "Suchitra", brideName = "Somenath" }) => {
    return (
        <motion.div
            className="text-center py-6 sm:py-8"
            variants={scaleSpring}
        >
            {/* Decorative top */}
            <motion.div
                className="text-2xl sm:text-3xl mb-4 opacity-70"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 0.7, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                ❀ ✿ ❀
            </motion.div>

            {/* Couple names container */}
            <motion.div
                className="relative inline-block"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 12,
                    delay: 0.3,
                }}
            >
                {/* Groom name */}
                <motion.span
                    className="font-script text-4xl sm:text-5xl md:text-6xl text-gold-600 inline-block"
                    whileHover={{ scale: 1.05 }}
                >
                    {groomName}
                </motion.span>

                {/* Heart with beat animation */}
                <motion.span
                    className="mx-3 sm:mx-4 text-3xl sm:text-4xl inline-block text-rose-500"
                    animate={heartBeat.animate}
                >
                    ❤️
                </motion.span>

                {/* Bride name */}
                <motion.span
                    className="font-script text-4xl sm:text-5xl md:text-6xl text-gold-600 inline-block"
                    whileHover={{ scale: 1.05 }}
                >
                    {brideName}
                </motion.span>
            </motion.div>

            {/* "Request the pleasure of your company" text */}
            <motion.p
                className="font-body text-gray-600 mt-6 text-base sm:text-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                Request the pleasure of your company
            </motion.p>

            {/* Decorative bottom */}
            <motion.div
                className="flex items-center justify-center gap-3 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <span className="text-gold-400">✦</span>
                <span className="h-px w-20 sm:w-32 bg-gold-300" />
                <span className="text-gold-400">✦</span>
            </motion.div>
        </motion.div>
    );
};

export default CoupleNames;
