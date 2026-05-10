import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dbms } from './dbms';

describe('Dbms', () => {
  let component: Dbms;
  let fixture: ComponentFixture<Dbms>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dbms],
    }).compileComponents();

    fixture = TestBed.createComponent(Dbms);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
