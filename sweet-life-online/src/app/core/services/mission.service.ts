import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CompleteMissionResult, CreateMissionRequest, Mission, MissionFilters } from '../models/mission.model';

@Injectable({ providedIn: 'root' })
export class MissionService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/missions`;

  list(filters: MissionFilters = {}): Observable<Mission[]> {
    let params = new HttpParams();
    if (filters.status) params = params.set('status', filters.status);
    if (filters.category) params = params.set('category', filters.category);
    if (filters.parentId !== undefined) params = params.set('parentId', filters.parentId);
    return this.http.get<Mission[]>(this.url, { params });
  }

  create(req: CreateMissionRequest): Observable<Mission> {
    return this.http.post<Mission>(this.url, req);
  }
  
  complete(id: number): Observable<CompleteMissionResult> {
    return this.http.post<CompleteMissionResult>(`${this.url}/${id}/complete`, {});
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}