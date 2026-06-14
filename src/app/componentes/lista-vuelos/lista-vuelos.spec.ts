import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaVuelos } from './lista-vuelos';

describe('ListaVuelos', () => {
  let component: ListaVuelos;
  let fixture: ComponentFixture<ListaVuelos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaVuelos],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaVuelos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
