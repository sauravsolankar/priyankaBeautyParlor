import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TailoringServices } from './tailoring-services';

describe('TailoringServices', () => {
  let component: TailoringServices;
  let fixture: ComponentFixture<TailoringServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TailoringServices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TailoringServices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
