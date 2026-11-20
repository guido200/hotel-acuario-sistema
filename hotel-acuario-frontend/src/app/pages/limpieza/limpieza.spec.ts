import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Limpieza } from './limpieza';

describe('Limpieza', () => {
  let component: Limpieza;
  let fixture: ComponentFixture<Limpieza>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Limpieza],
    }).compileComponents();

    fixture = TestBed.createComponent(Limpieza);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
