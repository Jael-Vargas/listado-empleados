import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado';
import { Empleado } from '../../models/empleado';

@Component({
  selector: 'app-empleado-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './empleado-form.html',
  styleUrl: './empleado-form.css'
})
export class EmpleadoFormComponent {
  private empleadoService = inject(EmpleadoService);

  // Inicializamos un empleado vacío
  empleado: Empleado = {
    numEmpleado: '', nombre: '', correo: '', telefono: '', fechaNacimiento: '', sexo: 'Masculino'
  };

  agregar() {
    // Clonamos el objeto para evitar referencias de memoria
    this.empleadoService.agregarEmpleado({ ...this.empleado });

    // Limpiamos el formulario
    this.empleado = { numEmpleado: '', nombre: '', correo: '', telefono: '', fechaNacimiento: '', sexo: 'Masculino' };
  }
}
