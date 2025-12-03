import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render temperature dashboard', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges(); // aplica cambios
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-temperature-dashboard')).toBeTruthy();
  });
});
