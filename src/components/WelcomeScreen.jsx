/**
 * WelcomeScreen Component
 * Entry point with "Open Invitation" button
 * Displays beautiful welcome animation before showing the invitation
 */
import { motion } from 'framer-motion';
import { fadeSlideUp, scaleSpring, buttonHover } from '../animations/variants';

const WelcomeScreen = ({ onOpen, receiverName }) => {
    return (
        <motion.div
            className="min-h-screen flex flex-col items-center justify-center px-4 py-8 relative"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, scale: 0.95 }}
        >
            {/* Decorative top element */}
            <motion.div
                className="text-6xl sm:text-7xl mb-8"
                variants={scaleSpring}
                animate={{
                    y: [0, -8, 0],
                    rotate: [0, 1.5, -1.5, 0],
                    transition: {
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                }}
            >
                🧑‍🤝‍🧑
            </motion.div>


            {/* Welcome text */}
            <motion.p
                className="font-body text-lg sm:text-xl text-gray-600 mb-2 text-center"
                variants={fadeSlideUp}
            >
                You have received a special invitation
            </motion.p>

            {/* Receiver greeting */}
            <motion.h1
                className="font-display text-3xl sm:text-4xl md:text-5xl text-gray-800 mb-8 text-center"
                variants={fadeSlideUp}
            >
                Dear <span className="text-gold-600 font-semibold">{receiverName}</span>
            </motion.h1>

            {/* Envelope icon */}
            <motion.div
                className="text-6xl sm:text-7xl mb-8"
                variants={scaleSpring}
                animate={{
                    y: [0, -10, 0],
                    transition: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                    },
                }}
            >
                💌
            </motion.div>

            {/* Open button */}
            <motion.button
                onClick={onOpen}
                className="group relative px-8 py-4 sm:px-10 sm:py-5 bg-gradient-to-r from-gold-500 to-gold-600 text-white font-display text-lg sm:text-xl rounded-full shadow-elegant hover:shadow-glow transition-all duration-300 overflow-hidden"
                variants={buttonHover}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
            >
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                <span className="relative flex items-center gap-3">
                    <span>Open Invitation</span>
                    <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        →
                    </motion.span>
                </span>
            </motion.button>

            {/* Decorative bottom text */}
            <motion.p
                className="mt-12 font-script text-xl sm:text-2xl text-gold-600"
                variants={fadeSlideUp}
            >
                A moment of love awaits...
            </motion.p>

            {/* Corner decorations */}
            <motion.div
                className="absolute top-8 left-8 text-3xl opacity-40"
                initial={{ opacity: 0, rotate: -20 }}
                animate={{ opacity: 0.4, rotate: 0 }}
                transition={{ delay: 0.5 }}
            >
                🌸
            </motion.div>
            <motion.div
                className="absolute top-8 right-8 text-3xl opacity-40"
                initial={{ opacity: 0, rotate: 20 }}
                animate={{ opacity: 0.4, rotate: 0 }}
                transition={{ delay: 0.6 }}
            >
                🌺
            </motion.div>
            <motion.div
                className="absolute bottom-8 left-8 text-3xl opacity-40"
                initial={{ opacity: 0, rotate: 20 }}
                animate={{ opacity: 0.4, rotate: 0 }}
                transition={{ delay: 0.7 }}
            >
                🌷
            </motion.div>
            <motion.div
                className="absolute bottom-8 right-8 text-3xl opacity-40"
                initial={{ opacity: 0, rotate: -20 }}
                animate={{ opacity: 0.4, rotate: 0 }}
                transition={{ delay: 0.8 }}
            >
                🌹
            </motion.div>
        </motion.div>
    );
};

export default WelcomeScreen;
