import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SecondScene } from './second-scene';

describe('SecondScene', () => {
  let component: SecondScene;
  let fixture: ComponentFixture<SecondScene>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SecondScene]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SecondScene);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
