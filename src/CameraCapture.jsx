import { useEffect, useRef, useState } from 'react';
export default function CameraCapture({ onCapture, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [error, setError] = useState('');
  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
          });
        streamRef.current = stream;
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
        } catch (err) {
        setError('Camera not available: ' + err.message);
        }
    }
    startCamera();
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  function takePhoto() {      // Take a photo: draw the current video frame on a canvas, then save it as a JPEG
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 800 / video.videoWidth);// Make the photo at most 800px wide so it is small enough to store
    canvas.width = video.videoWidth * scale;
    canvas.height = video.videoHeight * scale;
    canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
        onCapture(canvas.toDataURL('image/jpeg', 0.6));
  }
   return (
    <div className="camera">
      {error ? (
        <p className="camera-error">{error}</p>
      ) : (
      <video ref={videoRef} playsInline muted />
      )}
      <div className="camera-buttons">
        <button type="button" className="grey" onClick={onClose}>Cancel</button>
        {!error && <button type="button" onClick={takePhoto}>Take photo</button>}
      </div>
    </div>
  );
}
