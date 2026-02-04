import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexCarritoComponent } from './index-carrito.component';

describe('IndexCarritoComponent', () => {
  let component: IndexCarritoComponent;
  let fixture: ComponentFixture<IndexCarritoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexCarritoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexCarritoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
