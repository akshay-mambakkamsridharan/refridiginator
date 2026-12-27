import { motion } from 'framer-motion'
import { signInWithGoogle } from '../firebase'

export function LoginScreen() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#e0f5ec] via-[#d4f0e4] to-[#fef9f3] flex flex-col items-center justify-center p-6">
      {/* Floating food emojis */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {['🥛', '🧀', '🥕', '🍎', '🥚', '🥬'].map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-3xl opacity-20"
            style={{
              left: `${15 + i * 14}%`,
              top: `${10 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -12, 0],
              rotate: [0, i % 2 ? 10 : -10, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 200 }}
        className="relative text-center"
      >
        {/* Logo */}
        <motion.div
          animate={{ rotateZ: [0, -5, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-8xl mb-4 drop-shadow-sm"
        >
          🧊
        </motion.div>

        <h1 className="text-4xl font-black text-gray-800 mb-2 tracking-tight">FridgeTrack</h1>
        <p className="text-gray-400 mb-12 text-lg font-medium">Know what's fresh. Always.</p>

        <motion.button
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => signInWithGoogle()}
          className="bg-white rounded-2xl px-8 py-4 shadow-lg shadow-gray-200/50 flex items-center gap-3 mx-auto text-lg font-semibold text-gray-700 hover:shadow-xl transition-all border border-gray-100"
        >
          <svg width="22" height="22" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Sign in with Google
        </motion.button>
      </motion.div>
    </div>
  )
}
