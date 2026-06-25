import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header';
import { EmpleadoFormComponent } from './components/empleado-form/empleado-form';
import { EmpleadoListComponent } from './components/empleado-list/empleado-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, EmpleadoFormComponent, EmpleadoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {}
