import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Behance } from './behance';

describe('Behance', () => {
  let component: Behance;
  let fixture: ComponentFixture<Behance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Behance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Behance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
