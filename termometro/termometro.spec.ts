import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Termometro } from './termometro';

describe('Termometro', () => {
  let component: Termometro;
  let fixture: ComponentFixture<Termometro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Termometro]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Termometro);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
