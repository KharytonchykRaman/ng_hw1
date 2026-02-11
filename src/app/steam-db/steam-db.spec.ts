import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SteamDB } from './steam-db';

describe('SteamDB', () => {
  let component: SteamDB;
  let fixture: ComponentFixture<SteamDB>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SteamDB]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SteamDB);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
