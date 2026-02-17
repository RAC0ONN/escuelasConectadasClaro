import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-welcome',
  standalone: false,
  templateUrl: './welcome.html',
  styleUrls: ['./welcome.css']
})
export class Welcome {
  constructor(private router: Router) {}
  skins: string[] = [
    '/assets/Pennywise.png',
    '/assets/dolly.png',
    '/assets/skins_1.png',
    '/assets/skins_2.PNG',
    '/assets/skins_3.png',

  ];
  currentIndex: number = 0;

  get currentSkin(): string {
    return this.skins[this.currentIndex];
  }

  nextSkin(): void {
    this.currentIndex = (this.currentIndex + 1) % this.skins.length;
  }

  prevSkin(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.skins.length) % this.skins.length;
  }

  goToTeacher(): void {
    this.router.navigate(['/teacher']);
  }


  goToIntroScene(): void {
    this.router.navigate(['/intro-scene']);
  }

}
