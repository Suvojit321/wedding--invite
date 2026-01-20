/**
 * Greeting Component
 * Displays "Dear {ReceiverName}" at top and "With love, {SenderName}" at bottom
 */
import { motion } from 'framer-motion';
import { fadeSlideUp, fadeSlideDown } from '../animations/variants';

const Greeting = ({ receiverName, senderName, position = 'top' }) => {
    // Top greeting (Dear ReceiverName)
    if (position === 'top') {
        return (
            <motion.div
                className="text-center mb-4 sm:mb-6"
                variants={fadeSlideDown}
            >
                <motion.p
                    className="font-body text-base sm:text-lg text-gray-500 mb-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    ❈ Dear ❈
                </motion.p>
                <motion.h2
                    className="font-script text-3xl sm:text-4xl text-gold-600"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, type: "spring", stiffness: 150 }}
                >
                    {receiverName}
                </motion.h2>
            </motion.div>
        );
    }

    // Bottom greeting (With love, SenderName)
    return (
        <motion.div
            className="text-center mt-6 sm:mt-8 pt-4 border-t border-gold-200/50"
            variants={fadeSlideUp}
        >
            {/* Decorative top */}
            <motion.div
                className="text-xl sm:text-2xl mb-3 opacity-70"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 0.4 }}
            >
                ❀ ─── ❀
            </motion.div>

            <motion.p
                className="font-body text-base sm:text-lg text-gray-500 mb-1 italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                With love,
            </motion.p>

            <motion.h3
                className="font-script text-2xl sm:text-3xl text-gold-600"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 150 }}
            >
                {senderName}
            </motion.h3>

            {/* Family mention */}
            <motion.p
                className="font-body text-sm text-gray-400 mt-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
            >
                & Families
            </motion.p>

            {/* Decorative bottom element */}
            <motion.div
                className="text-2xl sm:text-3xl mt-4 opacity-60"
                initial={{ opacity: 0, rotate: -10 }}
                animate={{ opacity: 0.6, rotate: 0 }}
                transition={{ delay: 0.8 }}
            >
                🌸
            </motion.div>
        </motion.div>
    );
};

export default Greeting;
