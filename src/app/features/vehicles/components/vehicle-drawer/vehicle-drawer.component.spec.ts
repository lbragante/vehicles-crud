import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleDrawer } from './vehicle-drawer.component';

describe('VehicleDrawer', () => {
  let component: VehicleDrawer;
  let fixture: ComponentFixture<VehicleDrawer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleDrawer],
    }).compileComponents();

    fixture = TestBed.createComponent(VehicleDrawer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
