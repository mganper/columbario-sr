import { routes } from './app.routes';

describe('app routes', () => {
  it('redirige la ruta inicial a la sección de nichos', () => {
    const mainRoute = routes.find(route => route.path === '');
    const defaultChildRoute = mainRoute?.children?.find(route => route.path === '');

    expect(defaultChildRoute?.redirectTo).toBe('nichos');
    expect(defaultChildRoute?.pathMatch).toBe('full');
  });
});