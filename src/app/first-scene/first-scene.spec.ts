import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirstScene } from './first-scene';

describe('FirstScene', () => {
  let component: FirstScene;
  let fixture: ComponentFixture<FirstScene>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FirstScene]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FirstScene);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
