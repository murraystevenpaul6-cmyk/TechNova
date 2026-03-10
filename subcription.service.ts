import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class SubscriptionService {
  private apiUrl = 'http://localhost:3000/api/subscribe';

  constructor(private http: HttpClient) {}

  subscribe(data: any) {
    return this.http.post(this.apiUrl, data);
  }
}
