import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';
import { User } from 'src/app/models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = `${environment.apiBaseUrl}/auth/users`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // 🔹 GET all users
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl, { headers: this.getAuthHeaders() });
  }

  // 🔹 PUT update user
  updateUser(userId: string, userData: User): Observable<User> {
    const url = `${this.baseUrl}/${userId}`;
    return this.http.put<User>(url, userData, { headers: this.getAuthHeaders() });
  }

  // 🔹 POST upload profile image
  uploadProfileImage(userId: string, file: File): Observable<string> {
    const url = `${this.baseUrl}/${userId}/profile-image`;
    const formData = new FormData();
    formData.append('image', file);

    return this.http.post<string>(url, formData, {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`
      })
    });
  }

  // 🔹 DELETE profile image
  deleteProfileImage(userId: string): Observable<void> {
    const url = `${this.baseUrl}/${userId}/profile-image`;
    return this.http.delete<void>(url, { headers: this.getAuthHeaders() });
  }

  // 🔹 DELETE user
  deleteUser(userId: string): Observable<void> {
    const url = `${this.baseUrl}/${userId}`;
    return this.http.delete<void>(url, { headers: this.getAuthHeaders() });
  }
}
