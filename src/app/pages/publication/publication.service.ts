import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Publication } from '../../models/publication.model';
import { environment } from '../../environments/environment';
import { Commentaire } from 'src/app/models/Commentaire.model';

@Injectable({
  providedIn: 'root'
})
export class PublicationService {
  private baseUrl = `${environment.apiBaseUrl}/auth/publications`;

  constructor(private http: HttpClient) {}

  // ✅ Fonction privée pour ajouter les headers d'authentification
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token'); // ou sessionStorage
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  createPublication(formData: FormData): Observable<Publication> {
    const headers = this.getAuthHeaders();
    return this.http.post<Publication>(`${this.baseUrl}/create`, formData, { headers });
  }

  updatePublication(id: string, formData: FormData): Observable<Publication> {
    const headers = this.getAuthHeaders();
    return this.http.put<Publication>(`${this.baseUrl}/update/${id}`, formData, { headers });
  }

  deletePublication(id: string): Observable<void> {
    const headers = this.getAuthHeaders();
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`, { headers });
  }

  getPublicationById(id: string): Observable<Publication> {
    const headers = this.getAuthHeaders();
    return this.http.get<Publication>(`${this.baseUrl}/${id}`, { headers });
  }

  getAllPublications(): Observable<Publication[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<Publication[]>(`${this.baseUrl}/all`, { headers });
  }

  addLike(id: string, userId: string): Observable<Publication> {
    const headers = this.getAuthHeaders();
    const params = new HttpParams().set('userId', userId);
    return this.http.post<Publication>(`${this.baseUrl}/${id}/like`, null, { headers, params });
  }

 
   addComment(publicationId: string, commentDTO: Commentaire): Observable<Publication> {
    const headers = this.getAuthHeaders();
    return this.http.post<Publication>(
      `${this.baseUrl}/${publicationId}/comments`, 
      commentDTO,
      { headers }
    );
  }
getPublicationsByUser(userId: string): Observable<Publication[]> {
  const headers = this.getAuthHeaders();
  return this.http.get<Publication[]>(`${this.baseUrl}/user/${userId}`, { headers });
}
  deleteComment(publicationId: string, commentId: string): Observable<Publication> {
  const headers = this.getAuthHeaders();
   return this.http.delete<Publication>(
      `${this.baseUrl}/${publicationId}/comments/${commentId}`, { headers });
}
removeLike(publicationId: string, userId: string): Observable<Publication> {
  const headers = this.getAuthHeaders();
  return this.http.delete<Publication>(`${this.baseUrl}/${publicationId}/like/${userId}`, { headers });
}

 
}
