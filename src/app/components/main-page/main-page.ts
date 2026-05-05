import { Component, OnInit } from '@angular/core';
import { SideMenu } from '../side-menu/side-menu';
import { EmotionPreview } from '../emotion-preview/emotion-preview';
import { LivePreview } from "../live-preview/live-preview";

@Component({
  selector: 'app-main-page',
  imports: [
    SideMenu,
    EmotionPreview,
    LivePreview
  ],
  templateUrl: './main-page.html',
  styleUrl: './main-page.css',
})
export class MainPage {
  public selectedVideoInput: MediaDeviceInfo | null = null;
  public selectedEmotion: string | null = null;
}
