import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { environment } from '../../../environments/environment';

export interface ApiChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

export interface ChatApiResponse {
  reply: string;
}

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private readonly apiUrl = `${environment.apiUrl}/api/chat`;

  constructor(private http: HttpClient) {}

  sendMessage(messages: ApiChatMessage[]): Observable<ChatApiResponse> {
    return this.http
      .post<ChatApiResponse>(this.apiUrl, { messages })
      .pipe(timeout(20000), catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse | Error): Observable<never> {
    if (!(error instanceof HttpErrorResponse)) {
      return throwError(
        () =>
          new Error(
            'Response took a bit too long. Please try again or reach us directly on WhatsApp at https://wa.me/916361861352.',
          ),
      );
    }

    const serverMessage =
      typeof error.error?.error === 'string' && error.error.error.trim().length > 0
        ? error.error.error
        : null;

    const fallback =
      error.status === 0
        ? 'Unable to connect right now. Please check your internet or reach us on WhatsApp at https://wa.me/916361861352.'
        : 'I hit a quick snag connecting right now. Please try again or reach our team on /contact or https://wa.me/916361861352.';

    return throwError(() => new Error(serverMessage || fallback));
  }
}
