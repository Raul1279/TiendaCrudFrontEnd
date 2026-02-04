import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexArticuloComponent } from './index-articulo.component';

describe('IndexArticuloComponent', () => {
  let component: IndexArticuloComponent;
  let fixture: ComponentFixture<IndexArticuloComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexArticuloComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexArticuloComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
