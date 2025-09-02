import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sinistres } from './sinistres';

describe('Sinistres', () => {
  let component: Sinistres;
  let fixture: ComponentFixture<Sinistres>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sinistres]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Sinistres);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
