import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Formtest } from './formtest';

describe('Formtest', () => {
  let component: Formtest;
  let fixture: ComponentFixture<Formtest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formtest],
    }).compileComponents();

    fixture = TestBed.createComponent(Formtest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
