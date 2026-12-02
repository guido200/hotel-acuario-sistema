import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TiposHabitacionComponent } from './tipos-habitacion'; // <-- Ya corregido

describe('TiposHabitacionComponent', () => { // <-- Corregido
  let component: TiposHabitacionComponent; // <-- Corregido
  let fixture: ComponentFixture<TiposHabitacionComponent>; // <-- Corregido

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TiposHabitacionComponent], // <-- Corregido
    }).compileComponents();

    fixture = TestBed.createComponent(TiposHabitacionComponent); // <-- Corregido
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});