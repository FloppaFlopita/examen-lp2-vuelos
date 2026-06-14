import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaEquipajes } from './lista-equipajes';

describe('ListaEquipajes', () => {
  let component: ListaEquipajes;
  let fixture: ComponentFixture<ListaEquipajes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaEquipajes],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaEquipajes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
