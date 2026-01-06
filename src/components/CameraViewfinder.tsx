import { useRef, useState, useCallback } from 'react';
import Webcam from 'react-webcam';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraViewfinderProps {
  onCapture: (imageSrc: string) => void;
}

export function CameraViewfinder({ onCapture }: CameraViewfinderProps) {
  const webcamRef = useRef<Webcam>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [showHelp, setShowHelp] = useState(true);
  const [cameraReady, setCameraReady] = useState(false);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');

  const videoConstraints = {
    width: { ideal: 1920 },
    height: { ideal: 1080 },
    facingMode: facingMode,
    aspectRatio: { ideal: 16 / 9 },
  };

  const triggerHapticFeedback = () => {
    if ('vibrate' in navigator) {
      navigator.vibrate(10);
    }
  };

  const handleCapture = useCallback(() => {
    if (!webcamRef.current || isCapturing) return;

    triggerHapticFeedback();
    setIsCapturing(true);
    setShowFlash(true);

    // Simulate camera flash effect
    setTimeout(() => {
      setShowFlash(false);
    }, 150);

    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      onCapture(imageSrc);
    }

    setTimeout(() => {
      setIsCapturing(false);
    }, 300);
  }, [isCapturing, onCapture]);

  const toggleCamera = () => {
    triggerHapticFeedback();
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };

  const dismissHelp = () => {
    triggerHapticFeedback();
    setShowHelp(false);
  };

  return (
    <div className="relative w-full h-full bg-black overflow-hidden">
      {/* Camera Feed */}
      <Webcam
        ref={webcamRef}
        audio={false}
        screenshotFormat="image/jpeg"
        screenshotQuality={0.92}
        videoConstraints={videoConstraints}
        onUserMedia={() => setCameraReady(true)}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Flash Overlay */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="absolute inset-0 bg-white z-50"
          />
        )}
      </AnimatePresence>

      {/* Viewfinder Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top gradient overlay */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/40 to-transparent safe-area-top" />

        {/* Bottom gradient overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Scanning Frame */}
        <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-48">
          {/* Corner brackets */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-3 border-l-3 border-white/80 rounded-tl-lg" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-3 border-r-3 border-white/80 rounded-tr-lg" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-3 border-l-3 border-white/80 rounded-bl-lg" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-3 border-r-3 border-white/80 rounded-br-lg" />

          {/* Scanning line animation */}
          {cameraReady && (
            <motion.div
              className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-mint to-transparent"
              animate={{
                top: ['0%', '100%', '0%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          )}
        </div>
      </div>

      {/* Help Overlay */}
      <AnimatePresence>
        {showHelp && cameraReady && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 flex items-center justify-center z-40"
            onClick={dismissHelp}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-cream rounded-3xl p-6 mx-6 max-w-sm text-center pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 bg-peach rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                How to Scan
              </h3>
              <p className="text-gray-600 mb-4">
                Align the ingredient list within the frame. Hold steady and tap the scan button.
              </p>
              <button
                onClick={dismissHelp}
                className="haptic-button bg-coral text-white px-6 py-3 rounded-2xl font-medium"
              >
                Got it!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Controls */}
      <div className="absolute top-0 left-0 right-0 safe-area-top z-30">
        <div className="flex items-center justify-between px-4 pt-2">
          {/* Flash toggle (placeholder) */}
          <button
            className="haptic-button w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            onClick={triggerHapticFeedback}
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </button>

          {/* Help button */}
          <button
            className="haptic-button w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            onClick={() => setShowHelp(true)}
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 safe-area-bottom z-30">
        <div className="flex items-center justify-center pb-8 pt-4">
          {/* Camera flip button */}
          <button
            className="haptic-button absolute left-8 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
            onClick={toggleCamera}
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>

          {/* Shutter Button */}
          <motion.button
            className="shutter-button relative"
            onClick={handleCapture}
            disabled={isCapturing || !cameraReady}
            whileTap={{ scale: 0.9 }}
          >
            {/* Outer ring */}
            <div className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center">
              {/* Inner button */}
              <motion.div
                className="w-16 h-16 rounded-full bg-white"
                animate={{
                  scale: isCapturing ? 0.85 : 1,
                }}
                transition={{ duration: 0.15 }}
              />
            </div>

            {/* Scanning indicator */}
            {!cameraReady && (
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-20 h-20 rounded-full border-4 border-mint border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            )}
          </motion.button>

          {/* Gallery button (placeholder) */}
          <button
            className="haptic-button absolute right-8 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center overflow-hidden"
            onClick={triggerHapticFeedback}
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </button>
        </div>

        {/* Hint text */}
        <motion.p
          className="text-center text-white/70 text-sm pb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          Point at ingredients list
        </motion.p>
      </div>
    </div>
  );
}
