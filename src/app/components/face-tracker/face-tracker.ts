import { Component, ElementRef, input, OnInit, ViewChild, output } from '@angular/core';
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

  @ViewChild('video') videoElement!: ElementRef<HTMLVideoElement>;

  constructor(private elRef: ElementRef) {
    faceapi.nets.tinyFaceDetector.loadFromUri('./models')
    faceapi.nets.faceLandmark68Net.loadFromUri('./models')
    faceapi.nets.faceRecognitionNet.loadFromUri('./models')
    faceapi.nets.faceExpressionNet.loadFromUri('./models')
  }

  ngOnInit() {
    this.startVideo();
  }

  public OnPlay() {
    setInterval(async () => {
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

      const expressions = detections.detections[0].expressions;
      const mostProbableEmotion = Object.entries(expressions).reduce((a, b) => a[1] > b[1] ? a : b)[0];

      if (mostProbableEmotion != undefined) {
        this.detectedEmotion.emit(mostProbableEmotion || "Unknown")
      }
    }, 500)
  }

  private startVideo() {
    const deviceId = (this.selectedVideoInput() as MediaDeviceInfo)?.deviceId;

    navigator.mediaDevices.getUserMedia({
      video: deviceId
        ? { deviceId: { exact: deviceId } }
        : true
    })
    .then(stream => {
      const video: HTMLVideoElement = this.videoElement.nativeElement;
      video.srcObject = stream;
    })
    .catch(err => console.log(err));
  }
}