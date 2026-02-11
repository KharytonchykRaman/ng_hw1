import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ozon } from './ozon';

describe('Ozon', () => {
  let component: Ozon;
  let fixture: ComponentFixture<Ozon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Ozon]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ozon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
