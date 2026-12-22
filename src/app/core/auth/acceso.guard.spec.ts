import { ActivatedRouteSnapshot } from '@angular/router';
import { of } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { AccesoGuard } from './acceso.guard';

const permite = (rolesRuta: unknown, rolesUsuario: string[], estado = 'autenticado', accesoComun = false): boolean => { const auth = { estado$: of(estado), usuario: { Roles: rolesUsuario } } as unknown as AuthService; let resultado = false; new AccesoGuard(auth).canActivate({ data: { roles: rolesRuta, accesoComun } } as unknown as ActivatedRouteSnapshot).subscribe(valor => resultado = valor); return resultado; };

it('deniega rutas sin roles configurados o con datos invalidos incluso a Admin', () => { [undefined, null, 'Notarial', [''], [4], ['Notarial', null]].forEach(roles => expect(permite(roles, ['Admin'])).toBeFalse()); });
it('solo permite listas vacias con acceso comun explicito y sesion autenticada', () => { expect(permite([], ['Admin'])).toBeFalse(); expect(permite([], ['Contable'], 'autenticado', true)).toBeTrue(); expect(permite([], ['Contable'], 'no_autenticado', true)).toBeFalse(); });
it('restringe la ruta notarial a sus roles', () => { expect(permite(['Notarial'], ['Contable'])).toBeFalse(); expect(permite(['Notarial'], ['Notarial'])).toBeTrue(); expect(permite(['Notarial'], ['Admin'])).toBeTrue(); });
it('separa roles en listas de acceso explicitas', () => { expect(permite(['Contable'], ['Notarial'])).toBeFalse(); expect(permite(['AreaTecnica'], ['Contable'])).toBeFalse(); expect(permite(['Contable'], ['Contable'])).toBeTrue(); });