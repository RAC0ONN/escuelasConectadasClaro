import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ThirdScene } from './third-scene';

describe('ThirdScene', () => {
  let component: ThirdScene;
  let fixture: ComponentFixture<ThirdScene>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ThirdScene]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ThirdScene);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
