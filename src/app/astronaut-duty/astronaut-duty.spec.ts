import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AstronautDuty } from './astronaut-duty';

describe('AstronautDuty', () => {
  let component: AstronautDuty;
  let fixture: ComponentFixture<AstronautDuty>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AstronautDuty],
    }).compileComponents();

    fixture = TestBed.createComponent(AstronautDuty);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
