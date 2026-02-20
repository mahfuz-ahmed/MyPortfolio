import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AIWidgetComponent } from './components/ai-widget/aiwidget.component';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    AIWidgetComponent,
    NavbarComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'react-to-angular';
}
