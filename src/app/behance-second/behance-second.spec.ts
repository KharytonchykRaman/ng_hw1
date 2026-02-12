import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BehanceSecond } from './behance-second';

describe('BehanceSecond', () => {
  let component: BehanceSecond;
  let fixture: ComponentFixture<BehanceSecond>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BehanceSecond]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BehanceSecond);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
