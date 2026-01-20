/**
 * FloatingDecorations Component
 * Renders animated floating flowers, sparkles, and decorative elements
 */
import { motion } from 'framer-motion';

// Decorative elements configuration
const decorations = [
    { emoji: '🌸', size: 'text-2xl sm:text-3xl', position: 'top-[5%] left-[5%]', delay: 0 },
    { emoji: '✨', size: 'text-lg sm:text-xl', position: 'top-[10%] right-[10%]', delay: 0.5 },
    { emoji: '🌺', size: 'text-xl sm:text-2xl', position: 'top-[20%] left-[8%]', delay: 1 },
    { emoji: '💫', size: 'text-lg sm:text-xl', position: 'top-[15%] right-[5%]', delay: 1.5 },
    { emoji: '🌷', size: 'text-2xl sm:text-3xl', position: 'bottom-[20%] left-[5%]', delay: 2 },
    { emoji: '✨', size: 'text-xl sm:text-2xl', position: 'bottom-[15%] right-[8%]', delay: 2.5 },
    { emoji: '🌹', size: 'text-xl sm:text-2xl', position: 'bottom-[25%] right-[3%]', delay: 3 },
    { emoji: '💐', size: 'text-2xl sm:text-3xl', position: 'bottom-[10%] left-[10%]', delay: 3.5 },
    { emoji: '🪷', size: 'text-xl sm:text-2xl', position: 'top-[40%] left-[2%]', delay: 4 },
    { emoji: '🌼', size: 'text-lg sm:text-xl', position: 'top-[50%] right-[3%]', delay: 4.5 },
];

const FloatingDecorations = () => {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {decorations.map((item, index) => (
                <motion.div
                    key={index}
                    className={`absolute ${item.position} ${item.size} opacity-60`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                        opacity: [0.4, 0.7, 0.4],
                        scale: [0.8, 1, 0.8],
                        y: [-10, 10, -10],
                        rotate: [-5, 5, -5],
                    }}
                    transition={{
                        duration: 6,
                        delay: item.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    {item.emoji}
                </motion.div>
            ))}

            {/* Additional sparkle particles */}
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={`sparkle-${i}`}
                    className="absolute text-gold-400"
                    style={{
                        top: `${Math.random() * 80 + 10}%`,
                        left: `${Math.random() * 90 + 5}%`,
                    }}
                    animate={{
                        opacity: [0, 0.8, 0],
                        scale: [0.5, 1, 0.5],
                    }}
                    transition={{
                        duration: 3,
                        delay: i * 0.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    ✦
                </motion.div>
            ))}
        </div>
    );
};

export default FloatingDecorations;
