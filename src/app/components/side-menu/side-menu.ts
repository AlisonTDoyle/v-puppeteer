import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { WebcamService } from '../../services/webcam-service';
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
  public videoInputs: MediaDeviceInfo[] = [];

  constructor(private _webcamService: WebcamService, private _cdr: ChangeDetectorRef) {

  }

  // event handlers
  ngOnInit(): void {
    this.GetWebcams();
  }

  // methods
  private async GetWebcams() {
    this.videoInputs = await this._webcamService.GetAvailableWebcams();
    this._cdr.detectChanges();
  }
}
