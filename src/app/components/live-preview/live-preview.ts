import { ChangeDetectorRef, Component, input } from '@angular/core';
import * as canvas from 'canvas';
import * as faceapi from 'face-api.js';
import { FaceTracker } from "../face-tracker/face-tracker";

@Component({
  selector: 'live-preview',
  imports: [
    FaceTracker
  ],
  templateUrl: './live-preview.html',
  styleUrl: './live-preview.css',
})

export class LivePreview {
  selectedVideoInput = input();
  currentEmotion:string = "";

  constructor(private _cdr:ChangeDetectorRef) {

  }

  // event handler
  public UpdateCurrentEmotion(emotion:string) {
    if (emotion) {
      this.currentEmotion = emotion.toLocaleUpperCase();

    } else {
      this.currentEmotion = "Unknown";
    }

    this._cdr.detectChanges();
  }
}
