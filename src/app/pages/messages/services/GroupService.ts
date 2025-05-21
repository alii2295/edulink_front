import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/app/environments/environment';
import { Group } from 'src/app/models/Group';
import { Messagess } from 'src/app/models/Message';


@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private baseUrl = `${environment.apiBaseUrl}/auth/groups`;

  constructor(private http: HttpClient) {}

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('access_token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  createGroup(groupDTO: Group): Observable<Group> {
    const headers = this.getAuthHeaders();
    return this.http.post<Group>(this.baseUrl, groupDTO, { headers });
  }
getAllMessagesWithSender(groupId: string): Observable<Messagess[]> {
  const headers = this.getAuthHeaders();
  return this.http.get<Messagess[]>(`${this.baseUrl}/${groupId}/getAllMessagesWithSender`, { headers });
}

  joinGroup(groupId: string, userId: string): Observable<void> {
    const headers = this.getAuthHeaders();
    const params = new HttpParams().set('userId', userId);
    return this.http.post<void>(`${this.baseUrl}/${groupId}/join`, null, { headers, params });
  }

  leaveGroup(groupId: string, userId: string): Observable<void> {
    const headers = this.getAuthHeaders();
    const params = new HttpParams().set('userId', userId);
    return this.http.post<void>(`${this.baseUrl}/${groupId}/leave`, null, { headers, params });
  }

  postInGroup(groupId: string, message: Messagess): Observable<Messagess> {
    const headers = this.getAuthHeaders();
    return this.http.post<Messagess>(`${this.baseUrl}/${groupId}/messages`, message, { headers });
  }

  getGroupMessages(groupId: string): Observable<Messagess[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<Messagess[]>(`${this.baseUrl}/${groupId}/getAllMessagesWithSender`, { headers });
  }

  getAllGroups(): Observable<Group[]> {
    const headers = this.getAuthHeaders();
    return this.http.get<Group[]>(this.baseUrl, { headers });
  }
}
