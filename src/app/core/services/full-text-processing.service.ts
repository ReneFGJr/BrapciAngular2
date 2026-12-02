import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { finalize } from 'rxjs';
import { AuthService } from './auth.service';

@Injectable()
export class FullTextProcessingService {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  readonly pending = signal(false);
  readonly message = signal('');

  process(recordId: string | number | null): void {
    this.request(recordId, 'fulltext');
  }

  translate(recordId: string): void {
    this.request(recordId, 'translate');
  }

  private request(recordId: string | number | null, endpoint: 'fulltext' | 'translate'): void {
    const id = String(recordId ?? '').trim();
    if (!id || this.pending()) return;

    const action = endpoint === 'translate' ? 'traduzir o texto completo' : 'processar o texto completo';
    const apiKey = this.auth.getApiToken();
    if (!apiKey) {
      this.message.set(`Entre na sua conta para ${action}.`);
      return;
    }

    this.message.set('');
    this.pending.set(true);
    const url = `https://cip.brapci.inf.br/tools/nlp/${endpoint}/${encodeURIComponent(id)}`;
    this.http.get(url, { headers: { APIKEY: apiKey }, responseType: 'text' })
      .pipe(finalize(() => this.pending.set(false)))
      .subscribe({
        next: () => this.message.set(endpoint === 'translate'
          ? 'Solicitação de tradução enviada.'
          : 'Solicitação de processamento enviada.'),
        error: () => this.message.set(`Não foi possível ${action}.`),
      });
  }
}
