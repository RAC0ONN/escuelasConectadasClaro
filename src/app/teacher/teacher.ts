import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher',
  standalone: false,
  templateUrl: './teacher.html',
  styleUrls: ['./teacher.css']
})
export class Teacher {
  constructor(private router: Router) {}


}
