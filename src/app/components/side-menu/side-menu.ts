import { ChangeDetectorRef, Component, OnInit, output } from '@angular/core';
import { WebcamService } from '../../services/webcam-service/webcam-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'side-menu',
  imports: [
    CommonModule
  ],
  templateUrl: './side-menu.html',
  styleUrl: './side-menu.css',
})

export class SideMenu implements OnInit {
  public selectedVideoInput = output<any>();
  public selectedEmotion = output<string>();

  public videoInputs: MediaDeviceInfo[] = [];
  public emotions: string[] = [
    "Neutral",
    "Happy",
    "Sad",
    "Angry",
    "Excited",
    "Embarrassed"
  ]

  constructor(private _webcamService: WebcamService, private _cdr: ChangeDetectorRef) {

  }

  // event handlers
  ngOnInit(): void {
    this.GetWebcams();
  }

  public WebcamSelectionChanged(event: any) {
    let deviceName: string | null = event.target.value;

    if (deviceName) {
      this.selectedVideoInput.emit(deviceName);
    }
  }

  public EmotionSelectionChanged(event:any) {
    let emotion: string | null = event.target.value;

    if (emotion) {
      this.selectedEmotion.emit(emotion);
    }
  }

  // methods
  private async GetWebcams() {
    this.videoInputs = await this._webcamService.GetAvailableWebcams();
    this._cdr.detectChanges();
  }
}
