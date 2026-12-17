import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
    private http = inject(HttpClient);
    // TODO: Move this to environment.ts file for better configuration management
    private baseUrl = 'http://localhost:5288/api';

    get<T>(endpoint: string) {
        return this.http.get<{ message: string, utc: Date }>(`${this.baseUrl}/${endpoint}`);
    }
}
