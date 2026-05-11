export const distance = (a: any, b: any) => {
  return Math.hypot(a.x - b.x, a.y - b.y);
};

export const calculateEAR = (eye: any[]) => {
  const A = distance(eye[1], eye[5]);
  const B = distance(eye[2], eye[4]);
  const C = distance(eye[0], eye[3]);

  return (A + B) / (2.0 * C);
};

export const detectBlink = (
  landmarks: any,
  blinkFramesRef: any,
  setBlinkDetected: any
) => {

  const leftEye = landmarks.getLeftEye();

  const ear = calculateEAR(leftEye);

  if (ear < 0.20) {

    blinkFramesRef.current++;

  } else {

    if (blinkFramesRef.current >= 2) {
      setBlinkDetected(true);
    }

    blinkFramesRef.current = 0;
  }
};

export const detectHeadMovement = (
  landmarks: any,
  motionHistoryRef: any,
  setHeadMovementDetected: any
) => {

  const nose = landmarks.getNose()[3];

  motionHistoryRef.current.push(nose.x);

  if (motionHistoryRef.current.length > 15) {
    motionHistoryRef.current.shift();
  }

  const movement =
    Math.max(...motionHistoryRef.current) -
    Math.min(...motionHistoryRef.current);

  if (movement > 20) {
    setHeadMovementDetected(true);
  }
};

export const detectReplayAttack = (
  video: HTMLVideoElement,
  frameHashesRef: any
) => {

  const canvas = document.createElement('canvas');

  canvas.width = 32;
  canvas.height = 32;

  const ctx = canvas.getContext('2d');

  if (!ctx) return false;

  ctx.drawImage(video, 0, 0, 32, 32);

  const hash = canvas
    .toDataURL('image/jpeg', 0.3)
    .substring(100, 150);

  frameHashesRef.current.push(hash);

  if (frameHashesRef.current.length > 10) {
    frameHashesRef.current.shift();
  }

  const unique = new Set(frameHashesRef.current);

  return unique.size >= 3;
};