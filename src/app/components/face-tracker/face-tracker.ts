import { Component, ElementRef, input, OnInit, ViewChild, output, OnChanges, SimpleChanges } from '@angular/core';
import * as faceapi from 'face-api.js';
import { Detection } from '../../interfaces/face-detection';

@Component({
  selector: 'face-tracker',
  imports: [],
  templateUrl: './face-tracker.html',
  styleUrl: './face-tracker.css',
})
export class FaceTracker implements OnInit {
  public detectedEmotion = output<string>();
  public selectedVideoInput = input();

  private EMOTION_CHECK_INTERVAL_IN_MS: number = 1000;

  @ViewChild('video') videoElement!: ElementRef<HTMLVideoElement>;

  constructor(private elRef: ElementRef) {
    // import models to handle facial tracking
    faceapi.nets.tinyFaceDetector.loadFromUri('./models')
    faceapi.nets.faceLandmark68Net.loadFromUri('./models')
    faceapi.nets.faceRecognitionNet.loadFromUri('./models')
    faceapi.nets.faceExpressionNet.loadFromUri('./models')
  }

  // event handlers
  ngOnInit() {
    this.startVideo();
  }

  public OnPlay() {
    setInterval(async () => {
      // use faceapi to capture emotion from video stream
      const detections: Detection = {
        detections: await faceapi
          .detectAllFaces(
            this.videoElement.nativeElement,
            new faceapi.TinyFaceDetectorOptions()
          )
          .withFaceLandmarks()
          .withFaceExpressions(),
        timestamp: Date.now()
      };

      // capture most probable emotion
      let expressions = detections.detections[0].expressions;

      if (expressions) {
        let mostProbableEmotion = Object.entries(expressions).reduce((a, b) => a[1] > b[1] ? a : b)[0];
        this.detectedEmotion.emit(mostProbableEmotion)
      } else {
        this.detectedEmotion.emit("Unknown");
      }
    }, this.EMOTION_CHECK_INTERVAL_IN_MS)
  }

  // methods
  private startVideo() {
    let selectedDeviceId = (this.selectedVideoInput() as MediaDeviceInfo)?.deviceId;
    console.log(selectedDeviceId);

    // try to use selected webcam else default to whatever one is accessible
    navigator.mediaDevices.getUserMedia({
      video: selectedDeviceId
        ? { deviceId: { exact: selectedDeviceId } }
        : true
    })
      .then(stream => {
        // set video element's source to webcam stream
        const video: HTMLVideoElement = this.videoElement.nativeElement;
        video.srcObject = stream;
      })
      .catch(err => console.log(err));
  }
}