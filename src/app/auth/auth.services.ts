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

authenticate(request: LoginRequest): Observable<any> {
  return this.http.post<any>(`${this.baseUrl}/authenticate`, request);
}

  refreshToken(): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<any>(`${this.baseUrl}/refresh-token`, {}, { headers });
  }
}
