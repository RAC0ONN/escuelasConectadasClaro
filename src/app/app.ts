import { Component, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';


  @Injectable({
    providedIn: 'root'
  })
export class App {
  private urlApi='http://localhost:3000';
  constructor (private http: HttpClient){

  }

  protected readonly title = signal('escuelasConectadasClaro');
}
