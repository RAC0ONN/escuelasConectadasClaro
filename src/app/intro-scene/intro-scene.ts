import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-intro-scene',
  templateUrl: './intro-scene.html',
  styleUrls: ['./intro-scene.css']
})
export class IntroSceneComponent {

  constructor(private router: Router) {}

  goToFirstScene(): void {
    this.router.navigate(['/first-scene']);
  }
}
