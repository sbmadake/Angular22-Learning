import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = 'demo-token'; // read from an AuthService in real apps
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
