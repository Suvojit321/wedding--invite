/**
 * InvitationCard Component
 * Main card layout that orchestrates all child components
 */
import { motion } from 'framer-motion';
import { containerVariants, cardEntrance } from '../animations/variants';
import Header from './Header';
import CoupleNames from './CoupleNames';
import EventDetails from './EventDetails';
import Greeting from './Greeting';

const InvitationCard = ({ receiverName, senderName }) => {
    return (
        <motion.div
            className="min-h-screen flex items-center justify-center px-4 py-8 sm:py-12"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Main Card */}
            <motion.div
                className="relative w-full max-w-lg sm:max-w-xl md:max-w-2xl mx-auto"
                variants={cardEntrance}
            >
                {/* Outer decorative border */}
                <div className="absolute inset-0 bg-gradient-to-br from-gold-300/20 via-rose-200/20 to-gold-300/20 rounded-3xl transform rotate-1 scale-[1.02]" />

                {/* Card container */}
                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl shadow-card overflow-hidden">
                    {/* Top decorative border */}
                    <div className="h-2 bg-gradient-to-r from-gold-400 via-rose-400 to-gold-400" />

                    {/* Inner gold border pattern */}
                    <div className="m-3 sm:m-4 border-2 border-gold-300/50 rounded-2xl p-4 sm:p-6 md:p-8">
                        {/* Corner decorations */}
                        <div className="absolute top-8 left-8 text-gold-400 text-xl opacity-50">❈</div>
                        <div className="absolute top-8 right-8 text-gold-400 text-xl opacity-50">❈</div>

                        {/* Top Greeting */}
                        <Greeting receiverName={receiverName} position="top" />

                        {/* Header with wedding title */}
                        <Header />

                        {/* Couple Names */}
                        <CoupleNames />

                        {/* Event Details */}
                        <EventDetails />

                        {/* Bottom Greeting */}
                        <Greeting senderName={senderName} position="bottom" />

                        {/* Corner decorations bottom */}
                        <div className="absolute bottom-8 left-8 text-gold-400 text-xl opacity-50">❈</div>
                        <div className="absolute bottom-8 right-8 text-gold-400 text-xl opacity-50">❈</div>
                    </div>

                    {/* Bottom decorative border */}
                    <div className="h-2 bg-gradient-to-r from-gold-400 via-rose-400 to-gold-400" />
                </div>

                {/* Floating side decorations */}
                <motion.div
                    className="absolute -left-4 top-1/4 text-3xl opacity-40 hidden sm:block"
                    animate={{
                        y: [-5, 5, -5],
                        rotate: [-5, 5, -5],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    🌸
                </motion.div>
                <motion.div
                    className="absolute -right-4 top-1/3 text-3xl opacity-40 hidden sm:block"
                    animate={{
                        y: [5, -5, 5],
                        rotate: [5, -5, 5],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                >
                    🌺
                </motion.div>
                <motion.div
                    className="absolute -left-4 bottom-1/4 text-3xl opacity-40 hidden sm:block"
                    animate={{
                        y: [-5, 5, -5],
                        rotate: [5, -5, 5],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 2,
                    }}
                >
                    🌷
                </motion.div>
                <motion.div
                    className="absolute -right-4 bottom-1/3 text-3xl opacity-40 hidden sm:block"
                    animate={{
                        y: [5, -5, 5],
                        rotate: [-5, 5, -5],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1.5,
                    }}
                >
                    🌹
                </motion.div>
            </motion.div>
        </motion.div>
    );
};

export default InvitationCard;
