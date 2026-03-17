import { Component, OnInit } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { Router } from '@angular/router';
import { UsuariosService } from '../../services/usuarios-service';

@Component({
  selector: 'app-registro-screen',
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './registro-screen.html',
  styleUrl: './registro-screen.scss',
})
export class RegistroScreen implements OnInit {

  /* =========================
     Estado
     ========================= */
  public user: any = {};
  public errors: any = {};
  public isLoading = false;

  /* Password */
  public hide_1 = true;
  public inputType_1: 'password' | 'text' = 'password';

  /* Edades */
  public edades: Array<{ value: number }> = [];
// 
  /* Opciones de grado de estudios */
  public grados: string[] = ['PREPARATORIA', 'LICENCIATURA', 'MAESTRIA', 'DOCTORADO'];

  /* Estados de la república */
  public estados: string[] = [
    'Aguascalientes','Baja California','Baja California Sur','Campeche','Chiapas','Chihuahua',
    'Coahuila','Colima','Ciudad de México','Durango','Guanajuato','Guerrero','Hidalgo','Jalisco',
    'México','Michoacán','Morelos','Nayarit','Nuevo León','Oaxaca','Puebla','Querétaro','Quintana Roo',
    'San Luis Potosí','Sinaloa','Sonora','Tabasco','Tamaulipas','Tlaxcala','Veracruz','Yucatán','Zacatecas'
  ];

  constructor(
    private readonly router: Router,
    private usuariosService: UsuariosService
  ) {}

  ngOnInit(): void {
    // Initialization logic here
    //Vincular el esquema de usuario del servicio para inicializar el objeto user con las propiedades necesarias para el formulario de registro.
    // Esto asegura que el objeto user tenga la estructura correcta y facilita la validación posterior.
    this.user = this.usuariosService.esquemaUser();

    // Se inia el array de edades para el select del formulario de registro.
    this.llenarArrayEdades();
  }

  private llenarArrayEdades(): void {
    // Igual a su lógica original (18..80)
    this.edades = Array.from({ length: 63 }, (_, i) => ({ value: i + 18 }));
  }

  public terminosCondiciones(): void {
    // Aquí puede abrir modal / navegar / etc.
    alert('Aquí se mostrarán los Términos y Condiciones.');
  }

  public registrar(): void {
    if (this.isLoading) return;

    this.errors = this.usuariosService.validarUsuario(this.user);

    if (Object.keys(this.errors).length > 0) {
      return;
    }

    this.isLoading = true;

    this.usuariosService.registrarUser(this.user).subscribe({
      next: () => {
        this.isLoading = false;
        alert('Registro exitoso. ¡Bienvenido!');
        this.router.navigate(['app', 'home']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errors.general = err?.message || 'No se pudo completar el registro.';
      },
    });
  }

  public soloTexto(field: 'first_name' | 'last_name' | 'ciudad' | 'direccion'): void {
    if (!this.user[field]) return;
    this.user[field] = this.user[field]
      .toString()
      .replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s\-\.\,\#]/g, '')
      .trimStart();
  }

  public soloAlfanumerico(field: 'id_usuario' | 'curp' | 'rfc'): void {
    if (!this.user[field]) return;
    this.user[field] = this.user[field]
      .toString()
      .replace(/[^A-Za-z0-9]/g, '')
      .toUpperCase();
  }

  public quitarEspacios(field: 'password' | 'confirm_password'): void {
    if (!this.user[field]) return;
    this.user[field] = this.user[field].toString().replace(/\s+/g, '');
  }

  public goLogin(): void {
    this.router.navigate(['']); // ajuste según su app
  }

  public showPassword(): void {
    this.hide_1 = !this.hide_1;
    this.inputType_1 = this.hide_1 ? 'password' : 'text';
  }

}
