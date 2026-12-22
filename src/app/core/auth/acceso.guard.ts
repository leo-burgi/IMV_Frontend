import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot } from '@angular/router';
import { Observable } from 'rxjs';
import { filter, take, map } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
@Injectable({ providedIn: 'root' })
export class AccesoGuard implements CanActivate {
  constructor(private auth: AuthService) {}
  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    return this.auth.estado$.pipe(filter(estado => estado !== 'cargando'), take(1), map(estado => {
      const roles: unknown = route.data.roles;
      if (!Array.isArray(roles) || !roles.every(rol => typeof rol === 'string' && rol.trim().length > 0)) return false;
      return estado === 'autenticado' && (roles.length === 0 ? route.data.accesoComun === true : (this.auth.usuario?.Roles || []).some(rol => rol === 'Admin' || roles.indexOf(rol) >= 0));
    }));
  }
}
