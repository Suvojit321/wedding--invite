/**
 * Framer Motion Animation Variants
 * Centralized animation definitions for the wedding invitation
 */

// Container variant for staggered children animations
export const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

// Fade and slide up animation for text elements
export const fadeSlideUp = {
    hidden: {
        opacity: 0,
        y: 40
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94]
        }
    },
};

// Fade and slide down animation
export const fadeSlideDown = {
    hidden: {
        opacity: 0,
        y: -30
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.7,
            ease: "easeOut"
        }
    },
};

// Scale with spring animation for emphasis elements
export const scaleSpring = {
    hidden: {
        opacity: 0,
        scale: 0.8
    },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 200,
            damping: 15,
            mass: 1,
        },
    },
};

// Gentle pulse animation for title
export const pulseVariant = {
    animate: {
        scale: [1, 1.02, 1],
        transition: {
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
        },
    },
};

// Fade in animation
export const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            duration: 0.6
        }
    },
};

// Page transition for welcome screen to invitation
export const pageTransition = {
    initial: {
        opacity: 0,
        scale: 0.95
    },
    animate: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: "easeOut",
        }
    },
    exit: {
        opacity: 0,
        scale: 1.05,
        transition: {
            duration: 0.3,
        }
    },
};

// Floating animation for decorative elements
export const floatingVariant = {
    animate: {
        y: [-10, 10, -10],
        rotate: [-3, 3, -3],
        transition: {
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
        },
    },
};

// Sparkle animation
export const sparkleVariant = {
    animate: {
        opacity: [0.4, 1, 0.4],
        scale: [0.8, 1.2, 0.8],
        transition: {
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
        },
    },
};

// Heart beat animation for the heart emoji
export const heartBeat = {
    animate: {
        scale: [1, 1.2, 1, 1.2, 1],
        transition: {
            duration: 1.5,
            repeat: Infinity,
            repeatDelay: 1,
            ease: "easeInOut",
        },
    },
};

// Button hover animation
export const buttonHover = {
    rest: { scale: 1 },
    hover: {
        scale: 1.05,
        transition: {
            duration: 0.3,
            ease: "easeOut",
        }
    },
    tap: { scale: 0.95 },
};

// Card entrance animation
export const cardEntrance = {
    hidden: {
        opacity: 0,
        y: 50,
        rotateX: 15,
    },
    visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: {
            duration: 0.8,
            ease: [0.25, 0.46, 0.45, 0.94]
        }
    },
};

// Ornamental line animation
export const lineExpand = {
    hidden: {
        scaleX: 0,
        opacity: 0
    },
    visible: {
        scaleX: 1,
        opacity: 1,
        transition: {
            duration: 0.8,
            ease: "easeOut"
        }
    },
};
