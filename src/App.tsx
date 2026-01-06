import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { CameraViewfinder } from './components/CameraViewfinder';

function App() {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(true);
  const [networkUrl, setNetworkUrl] = useState('');

  useEffect(() => {
    // Detect if on mobile device
    const checkMobile = () => {
      const userAgent = navigator.userAgent || navigator.vendor;
      const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(
        userAgent.toLowerCase()
      );
      const isNarrowScreen = window.innerWidth < 768;
      setIsMobile(isMobileDevice || isNarrowScreen);
    };

    // Get network URL
    const getNetworkUrl = () => {
      const protocol = window.location.protocol;
      const port = window.location.port || '5173';
      // Use the current hostname - on dev this will be the network IP
      const host = window.location.hostname;
      setNetworkUrl(`${protocol}//${host}:${port}`);
    };

    checkMobile();
    getNetworkUrl();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleCapture = (imageSrc: string) => {
    setCapturedImage(imageSrc);
    console.log('Image captured:', imageSrc.substring(0, 50) + '...');
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  // Desktop view with QR code
  if (!isMobile) {
    return (
      <div className="w-full h-full bg-cream flex flex-col items-center justify-center p-8">
        <div className="max-w-md text-center">
          {/* Logo/Icon */}
          <div className="w-20 h-20 bg-peach rounded-3xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-coral" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>

          <h1 className="text-3xl font-bold text-gray-800 mb-2">SkinScan</h1>
          <p className="text-gray-500 mb-8">AI-Powered Skincare Ingredient Scanner</p>

          {/* QR Code */}
          <div className="bg-white p-6 rounded-3xl shadow-lg inline-block mb-6">
            <QRCodeSVG
              value={networkUrl}
              size={200}
              bgColor="#ffffff"
              fgColor="#1f2937"
              level="M"
              includeMargin={false}
            />
          </div>

          <p className="text-gray-600 mb-2">
            Scan with your phone to open the app
          </p>
          <p className="text-sm text-gray-400 font-mono bg-white/50 px-4 py-2 rounded-xl">
            {networkUrl}
          </p>

          {/* Features list */}
          <div className="mt-8 text-left bg-white/50 rounded-3xl p-6">
            <h3 className="font-semibold text-gray-700 mb-3">Features:</h3>
            <ul className="space-y-2 text-gray-600 text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-mint rounded-full"></span>
                Scan ingredient lists with your camera
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-mint rounded-full"></span>
                On-device OCR for instant results
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-mint rounded-full"></span>
                Health rating from 1-10
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-mint rounded-full"></span>
                Save scan history locally
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Mobile view with camera
  return (
    <div className="w-full h-full">
      {!capturedImage ? (
        <CameraViewfinder onCapture={handleCapture} />
      ) : (
        <div className="w-full h-full flex flex-col bg-cream">
          {/* Preview captured image */}
          <div className="flex-1 relative">
            <img
              src={capturedImage}
              alt="Captured"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Retake button */}
          <div className="safe-area-bottom p-4">
            <button
              onClick={handleRetake}
              className="haptic-button w-full bg-coral text-white py-4 rounded-3xl font-semibold text-lg"
            >
              Retake Photo
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
