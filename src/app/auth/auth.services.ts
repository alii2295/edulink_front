import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { environment } from '../environments/environment';
import { LoginRequest } from '../models/login-request';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = `${environment.apiBaseUrl}/auth`;

  constructor(private http: HttpClient) {}

  register(request: User): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/register`, request);
  }
storeUser(user: any): void {
  localStorage.setItem('user', JSON.stringify(user));
}
getUserInfo(): Observable<User> {
  const token = localStorage.getItem('access_token'); // <- corriger ici
  const headers = new HttpHeaders({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  });

  return this.http.get<User>(`${this.baseUrl}/me`, { headers });
}


// Récupérer l'utilisateur connecté
getCurrentUser(): any {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
}

// Supprimer l'utilisateur (ex : lors de logout)
clearUser(): void {
  localStorage.removeItem('user');
}
authenticate(request: LoginRequest): Observable<any> {
  return this.http.post<any>(`${this.baseUrl}/authenticate`, request);
}

  refreshToken(): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<any>(`${this.baseUrl}/refresh-token`, {}, { headers });
  }
}