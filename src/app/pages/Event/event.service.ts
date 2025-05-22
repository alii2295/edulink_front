import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MyEvent } from 'src/app/models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private apiUrl = 'http://localhost:8088/api/v1/auth/events';

  constructor(private http: HttpClient) {}
getAllEvents(): Observable<MyEvent[]> {
  return this.http.get<MyEvent[]>(this.apiUrl);
}

createEvent(event: MyEvent): Observable<MyEvent> {
  return this.http.post<MyEvent>(this.apiUrl, event);
}
}
