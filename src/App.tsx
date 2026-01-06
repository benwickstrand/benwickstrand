import { useState } from 'react';
import { CameraViewfinder } from './components/CameraViewfinder';

function App() {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCapture = (imageSrc: string) => {
    setCapturedImage(imageSrc);
    console.log('Image captured:', imageSrc.substring(0, 50) + '...');
    // TODO: Process image with OCR in next step
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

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
