import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay, Observable } from 'rxjs';

@Service()
export class Endpoints {
  readonly #http = inject(HttpClient);
  readonly #BASE_URL = 'http://localhost:3000';

  public getBasicResponse(): Observable<string> {
    return this.#http.get(this.#BASE_URL, { responseType: 'text' }).pipe(delay(500));
  }
}
