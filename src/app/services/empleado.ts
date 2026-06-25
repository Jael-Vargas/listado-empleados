import { Injectable } from '@angular/core';
import { Empleado } from '../models/empleado';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private empleados: Empleado[] = [
    { numEmpleado: '1', nombre: 'Eduardo Contreras', correo: 'eduardo@gmail.com', telefono: '477837465', fechaNacimiento: '2000-03-12', sexo: 'Masculino' },
    { numEmpleado: '2', nombre: 'Ana Torres', correo: 'ana@gmail.com', telefono: '477093615', fechaNacimiento: '2003-02-10', sexo: 'Femenino' },
    { numEmpleado: '3', nombre: 'Diana Medina', correo: 'diana@gmail.com', telefono: '478937482', fechaNacimiento: '2002-06-03', sexo: 'Femenino' },
    { numEmpleado: '4', nombre: 'Fernando Platas', correo: 'fernando@gmail.com', telefono: '4770293847', fechaNacimiento: '2006-04-07', sexo: 'Masculino' }
  ];

  getEmpleados(): Empleado[] {
    return this.empleados;
  }

  agregarEmpleado(empleado: Empleado) {
    this.empleados.push(empleado);
  }

  eliminarEmpleado(index: number) {
    this.empleados.splice(index, 1);
  }
}
