/**
 * EventDetails Component
 * Wedding date, venue, time, and blessings message
 */
import { motion } from 'framer-motion';
import { fadeSlideUp, containerVariants } from '../animations/variants';

const EventDetails = () => {
    // Wedding event details
    const weddingDetails = {
        date: "Friday, 6th february 2026",
        time: "6:00 PM onwards",
        venue: "Home Residence",
        address: "Raypur,Shillyaberia,Khejuri,East Midnapore",
        blessing: "May the divine blessings shower upon this beautiful union"
    };

    return (
        <motion.div
            className="text-center py-6 sm:py-8 space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Wedding Ceremony Section */}
            <motion.div variants={fadeSlideUp} className="space-y-3">
                <h3 className="font-display text-lg sm:text-xl text-gold-600 uppercase tracking-widest">
                    Wedding Ceremony
                </h3>

                {/* Date with icon */}
                <div className="flex items-center justify-center gap-2 text-gray-700">
                    <span className="text-xl">📅</span>
                    <p className="font-body text-base sm:text-lg">{weddingDetails.date}</p>
                </div>

                {/* Time with icon */}
                <div className="flex items-center justify-center gap-2 text-gray-700">
                    <span className="text-xl">⏰</span>
                    <p className="font-body text-base sm:text-lg">{weddingDetails.time}</p>
                </div>
            </motion.div>

            {/* Divider */}
            <motion.div
                className="flex items-center justify-center gap-2"
                variants={fadeSlideUp}
            >
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-300" />
                <span className="text-gold-400 text-sm">🪷</span>
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-300" />
            </motion.div>

            {/* Venue Section */}
            <motion.div variants={fadeSlideUp} className="space-y-2">
                <h3 className="font-display text-lg sm:text-xl text-gold-600 uppercase tracking-widest">
                    Venue
                </h3>

                {/* Venue name with icon */}
                <div className="flex items-center justify-center gap-2 text-gray-700">
                    <span className="text-xl">🏛️</span>
                    <p className="font-body text-base sm:text-lg font-medium">{weddingDetails.venue}</p>
                </div>

                {/* Address */}
                <p className="font-body text-sm sm:text-base text-gray-500 px-4 max-w-sm mx-auto">
                    📍 {weddingDetails.address}
                </p>
            </motion.div>

            {/* Divider */}
            <motion.div
                className="flex items-center justify-center gap-2"
                variants={fadeSlideUp}
            >
                <span className="h-px w-16 bg-gradient-to-r from-transparent to-gold-300" />
                <span className="text-gold-400 text-sm">✨</span>
                <span className="h-px w-16 bg-gradient-to-l from-transparent to-gold-300" />
            </motion.div>

            {/* Blessings */}
            <motion.div
                variants={fadeSlideUp}
                className="pt-2"
            >
                <p className="font-body text-sm sm:text-base text-gray-600 italic px-6 max-w-md mx-auto leading-relaxed">
                    ✨ {weddingDetails.blessing} ✨
                </p>
            </motion.div>

            {/* RSVP Note */}
            <motion.div
                variants={fadeSlideUp}
                className="pt-4"
            >
                <div className="inline-block px-6 py-3 rounded-full bg-gold-50 border border-gold-200">
                    <p className="font-body text-sm text-gold-700">
                        🙏 Your presence is our blessing 🙏
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default EventDetails;
