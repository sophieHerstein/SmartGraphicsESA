import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('AppComponent', () => {
  it('updates the scene title and reading progress together', () => {
    TestBed.configureTestingModule({ imports: [AppModule] });
    const app = TestBed.createComponent(AppComponent).componentInstance;

    app.setSceneTitleAndScrollProgress(5);

    expect(app.currentSceneTitle).toBe('Vor dem Sturm');
    expect(app.scrollProgress).toBe(50);
  });
});
