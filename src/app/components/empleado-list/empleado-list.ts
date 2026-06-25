import { Component, inject } from '@angular/core';
import { EmpleadoService } from '../../services/empleado';

@Component({
  selector: 'app-empleado-list',
  standalone: true,
  templateUrl: './empleado-list.html',
  styleUrl: './empleado-list.css'
})
export class EmpleadoListComponent {
  empleadoService = inject(EmpleadoService);

  get empleados() {
    return this.empleadoService.getEmpleados();
  }

  eliminar(index: number) {
    this.empleadoService.eliminarEmpleado(index);
  }
}
