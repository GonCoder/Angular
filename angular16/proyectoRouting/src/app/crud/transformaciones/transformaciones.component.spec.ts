import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TransformacionesComponent } from './transformaciones.component';

describe('TransformacionesComponent', () => {
  let component: TransformacionesComponent;
  let fixture: ComponentFixture<TransformacionesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TransformacionesComponent]
    });
    fixture = TestBed.createComponent(TransformacionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
