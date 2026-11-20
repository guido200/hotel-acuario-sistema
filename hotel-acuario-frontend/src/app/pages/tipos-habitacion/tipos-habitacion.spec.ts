import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TiposHabitacion } from './tipos-habitacion';

describe('TiposHabitacion', () => {
  let component: TiposHabitacion;
  let fixture: ComponentFixture<TiposHabitacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TiposHabitacion],
    }).compileComponents();

    fixture = TestBed.createComponent(TiposHabitacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
