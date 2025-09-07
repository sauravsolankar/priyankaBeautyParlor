import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeautyServices } from './beauty-services';

describe('BeautyServices', () => {
  let component: BeautyServices;
  let fixture: ComponentFixture<BeautyServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeautyServices]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeautyServices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
