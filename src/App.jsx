/**
 * Main App Component
 * Orchestrates the wedding invitation flow:
 * 1. Welcome Screen → 2. Invitation Card (after user interaction)
 */
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQueryParams } from './hooks/useQueryParams';
import WelcomeScreen from './components/WelcomeScreen';
import InvitationCard from './components/InvitationCard';
import FloatingDecorations from './components/FloatingDecorations';
import BackgroundMusic from './components/BackgroundMusic';

function App() {
  // State to track if invitation is opened
  const [isOpened, setIsOpened] = useState(false);

  // Get receiver and sender names from URL params
  const { receiverName, senderName } = useQueryParams();

  // Handle opening the invitation
  const handleOpenInvitation = () => {
    setIsOpened(true);
  };

  return (
    <div className="min-h-screen bg-gradient-wedding relative overflow-hidden">
      {/* Floating decorative elements */}
      <FloatingDecorations />

      {/* Background Music Component */}
      <BackgroundMusic shouldPlay={isOpened} />

      {/* Page content with AnimatePresence for transitions */}
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.div
            key="welcome"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
          >
            <WelcomeScreen
              onOpen={handleOpenInvitation}
              receiverName={receiverName}
            />
          </motion.div>
        ) : (
          <motion.div
            key="invitation"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <InvitationCard
              receiverName={receiverName}
              senderName={senderName}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle background gradient overlay */}
      <div className="fixed inset-0 pointer-events-none bg-gradient-radial from-transparent via-transparent to-gold-100/20 z-[-1]" />
    </div>
  );
}

export default App;
