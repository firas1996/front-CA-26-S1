import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Tickets {
  private httpClient = inject(HttpClient);
  private apiUrl = 'http://localhost:1234/tickets';

  getAll() {
    return this.httpClient.get(this.apiUrl);
  }
  createticket(ticket: ticket) {
    return this.httpClient.post(this.apiUrl, ticket).subscribe(() => {
      console.log('azer');
    });
  }
}
