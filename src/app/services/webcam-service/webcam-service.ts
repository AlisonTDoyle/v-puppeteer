import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class WebcamService {
  constructor() { }

  public async GetAvailableWebcams(): Promise<MediaDeviceInfo[]> {
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.filter(d => d.kind === 'videoinput');
  }
}
