import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexTiendaComponent } from './index-tienda.component';

describe('IndexTiendaComponent', () => {
  let component: IndexTiendaComponent;
  let fixture: ComponentFixture<IndexTiendaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IndexTiendaComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexTiendaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
