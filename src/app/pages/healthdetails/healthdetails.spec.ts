import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Healthdetails } from './healthdetails';

describe('Healthdetails', () => {
  let component: Healthdetails;
  let fixture: ComponentFixture<Healthdetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Healthdetails],
    }).compileComponents();

    fixture = TestBed.createComponent(Healthdetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
