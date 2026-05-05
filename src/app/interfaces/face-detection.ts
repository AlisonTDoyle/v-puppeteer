import * as faceapi from 'face-api.js';

export interface Detection {
  detections: faceapi.WithFaceExpressions<faceapi.WithFaceLandmarks<{ detection: faceapi.FaceDetection }>>[];
  timestamp: number;
}