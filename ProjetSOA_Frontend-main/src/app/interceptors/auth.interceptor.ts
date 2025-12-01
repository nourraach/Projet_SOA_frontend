import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // Récupérer le token depuis localStorage
  const token = localStorage.getItem('token');

  // Logs pour debugging
  console.log('🔍 [Interceptor] URL:', req.url);
  console.log('🔑 [Interceptor] Token:', token ? 'Présent ✅' : 'Absent ❌');

  // Si le token existe, l'ajouter aux headers
  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    
    console.log('✅ [Interceptor] Header Authorization ajouté');
    console.log('📋 [Interceptor] Headers:', clonedRequest.headers.keys());
    
    return next(clonedRequest);
  }

  // Sinon, continuer sans modification
  console.log('⚠️ [Interceptor] Pas de token, requête sans Authorization');
  return next(req);
};
