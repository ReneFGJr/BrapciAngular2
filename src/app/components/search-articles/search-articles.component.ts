import { CommonModule } from '@angular/common';
import { afterNextRender, Component, computed, DestroyRef, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AuthService } from '../../core/services/auth.service';
import { BasketService } from '../../core/services/basket.service';
import { FormBuilder, FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SessionService } from '../../core/services/session.service';
import { BrapciApiService, SearchMethod } from '../../core/services/brapci-api.service';
import { AreaEventsComponent } from '../area-events/area-events.component';
import { AreaNewsComponent } from '../area-news/area-news.component';
import { AreaStatisticsComponent } from '../area-statistics/area-statistics.component';
import { SearchResultComponent } from '../search-result/search-result.component';

@Component({
  selector: 'app-search-articles',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    TranslateModule,
    SearchResultComponent,
  ],
  templateUrl: './search-articles.component.html',
  styleUrl: './search-articles.component.scss',
})
export class SearchArticlesComponent {
  readonly decoration = signal<'hat' | 'fireworks' | null>(null);
  private readonly destroyRef = inject(DestroyRef);

  private readonly holidaySchedule = afterNextRender(() => {
    const fireworksStart = Date.parse('2026-12-31T00:00:00-03:00');
    const end = Date.parse('2027-01-06T00:00:00-03:00');
    let timeout: number | undefined;
    const update = () => {
      const now = Date.now();
      if (now >= end) {
        this.decoration.set(null);
        return;
      }
      const christmas = now < fireworksStart;
      this.decoration.set(christmas ? 'hat' : 'fireworks');
      const next = christmas ? fireworksStart : end;
      timeout = window.setTimeout(update, Math.min(next - now, 86_400_000));
    };
    update();
    this.destroyRef.onDestroy(() => window.clearTimeout(timeout));
  });

  public loadingImg: string = '/assets/img/loading.svg';
  private readonly basketService = inject(BasketService);
  private readonly brapciApiService = inject(BrapciApiService);
  private readonly sessionService = inject(SessionService);
  readonly searchMethods: SearchMethod[] = ['v3', 'v4', 'v5'];
  private readonly searchMethodCookie = 'brapci_search_method';
  private readonly authService = inject(AuthService);
  private readonly currentUser = toSignal(this.authService.currentUser$, { initialValue: null });
  readonly searchLimits = computed(() => this.currentUser() ? [1000, 2000, 3000, 4000, 5000] : [1000]);
  private readonly searchLimitCookie = 'brapci_search_limit';
  readonly areaNewsComponent = AreaNewsComponent;
  readonly areaEventsComponent = AreaEventsComponent;
  readonly areaStatisticsComponent = AreaStatisticsComponent;
  readonly showJsonPanel = signal(false);
  showFilters = false;
  search = false;
  private filtersAnimation?: Animation;

  toggleFilters(panel: HTMLDivElement): void {
    // Capture the current frame so repeated clicks reverse without a jump.
    const height = panel.getBoundingClientRect().height;
    const opacity = getComputedStyle(panel).opacity;
    this.filtersAnimation?.cancel();
    this.showFilters = !this.showFilters;
    panel.style.height = this.showFilters ? 'auto' : '0px';
    panel.style.opacity = this.showFilters ? '1' : '0';
    const targetHeight = this.showFilters ? panel.scrollHeight : 0;
    const animation = panel.animate(
      [
        { height: height + 'px', opacity },
        { height: targetHeight + 'px', opacity: this.showFilters ? 1 : 0 },
      ],
      { duration: 400, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' },
    );
    this.filtersAnimation = animation;
    animation.onfinish = () => {
      if (this.filtersAnimation === animation) this.filtersAnimation = undefined;
    };
  }


  filtersForm: FormGroup;
  yearsStart: number[] = [];
  yearsEnd: number[] = [];
  publicationTypes = [
    { label: 'Revistas Brasileiras', value: 'JA' },
    { label: 'Revistas estrangeiras', value: 'JE' },
    { label: 'Anais de eventos', value: 'EV' },
    { label: 'Livros e capítulo', value: 'BK' },
  ];
  searchFields = [
    { label: 'Título', value: 'TI' },
    { label: 'Resumo', value: 'AB' },
    { label: 'Palavras-chave', value: 'KW' },
    { label: 'Autor', value: 'AU' },
    { label: 'Todos os campos', value: 'FL' },
  ];

  constructor(private router: Router) {
    this.initYears();
    // Marca todos os tipos de publicação por padrão
    const allTypes = this.publicationTypes.map((t) => t.value);
    this.filtersForm = new FormGroup({
      year_start: new FormControl(this.yearsStart[0]),
      year_end: new FormControl(this.yearsEnd[0]),
      collection: new FormControl(allTypes),
      fields: new FormControl('FL'),
      method: new FormControl(this.savedSearchMethod(), { nonNullable: true }),
      limit: new FormControl(this.savedSearchLimit(), { nonNullable: true }),
    });
    effect(() => {
      const limit = this.normalizeSearchLimit(this.filtersForm.controls['limit'].value);
      this.filtersForm.patchValue({ limit }, { emitEvent: false });
    });
  }

  private savedSearchMethod(): SearchMethod {
    try {
      const saved = this.sessionService.getCookie(this.searchMethodCookie);
      return this.searchMethods.includes(saved as SearchMethod) ? saved as SearchMethod : 'v5';
    } catch {
      return 'v5';
    }
  }

  saveSearchMethod(method: SearchMethod): void {
    const allowedMethod = this.searchMethods.includes(method) ? method : 'v5';
    this.sessionService.setCookie(this.searchMethodCookie, allowedMethod);
  }

  private normalizeSearchLimit(value: unknown): number {
    const limit = Number(value);
    return this.searchLimits().includes(limit) ? limit : 1000;
  }

  private savedSearchLimit(): number {
    try {
      return this.normalizeSearchLimit(this.sessionService.getCookie(this.searchLimitCookie));
    } catch {
      return 1000;
    }
  }

  saveSearchLimit(limit: number): void {
    this.sessionService.setCookie(
      this.searchLimitCookie,
      String(this.normalizeSearchLimit(limit)),
    );
  }

  initYears() {
    const currentYear = new Date().getFullYear();
    for (let y = 1962; y <= currentYear + 1; y++) {
      this.yearsStart.push(y);
    }
    for (let y = currentYear + 1; y >= 1962; y--) {
      this.yearsEnd.push(y);
    }
  }

  onCollectionChange(event: any) {
    const value = event.target.value;
    const checked = event.target.checked;
    const collection = this.filtersForm.value.collection || [];
    if (checked) {
      if (!collection.includes(value)) {
        this.filtersForm.patchValue({ collection: [...collection, value] });
      }
    } else {
      this.filtersForm.patchValue({ collection: collection.filter((v: string) => v !== value) });
    }
  }

  readonly loading = signal(false);
  readonly apiResults = signal<unknown[]>([]);
  readonly filterSources = signal<unknown[]>([]);
  readonly filterAuthors = signal<unknown[]>([]);
  readonly filterKeywords = signal<unknown[]>([]);
  readonly rawSearchResponse = signal<unknown>(null);
  readonly query = signal(''); /* Termo preferido da busca */
  readonly hasResults = computed(() => this.apiResults().length > 0);
  readonly searchResponseJson = computed(() => {
    const response = this.rawSearchResponse();

    if (response === null || response === undefined) {
      return '';
    }

    try {
      return JSON.stringify(response, null, 2);
    } catch {
      return '[Nao foi possivel serializar a resposta da consulta]';
    }
  });

  get works(): any[] {
    const response = this.rawSearchResponse();
    if (response && typeof response === 'object' && 'works' in response) {
      return this.asArray((response as any).works);
    }
    return [];
  }

  get markedCount(): number {
    try {
      const marked = localStorage.getItem('marked');
      return !!marked ? JSON.parse(marked).length : 0;
    } catch {
      return 0;
    }
  }

  get hasMarked(): boolean {
    // Acesso direto ao localStorage para simplificar, pode ser adaptado para usar o serviço
    try {
      const marked = localStorage.getItem('marked');
      return !!marked && JSON.parse(marked).length > 0;
    } catch {
      return false;
    }
  }

  clearMarked() {
    if (window.confirm('Deseja realmente desmarcar todos os trabalhos selecionados?')) {
      // Use o serviço basket diretamente para garantir atualização reativa
      window.localStorage.setItem('marked', '[]');
      this.basketService.changed.emit();
    }
  }

  showResultsPanel(): void {
    this.showJsonPanel.set(false);
  }

  showJsonResponsePanel(): void {
    this.showJsonPanel.set(true);
  }

  searchInBrapci(filtersPanel?: HTMLDivElement): void {
    if (this.showFilters && filtersPanel) {
      this.toggleFilters(filtersPanel);
    }

    const term = this.query().trim();

    // Monta o array de filtros
    const filters = [
      { name: 'year_start', value: this.filtersForm.value.year_start },
      { name: 'year_end', value: this.filtersForm.value.year_end },
      { name: 'collection', value: this.filtersForm.value.collection },
      { name: 'field', value: this.filtersForm.value.fields },
      { name: 'offset', value: this.normalizeSearchLimit(this.filtersForm.value.limit) },
    ];

    if (!term) {
      this.search = false;
      this.showJsonPanel.set(false);
      this.apiResults.set([]);
      this.filterSources.set([]);
      this.filterAuthors.set([]);
      this.filterKeywords.set([]);
      this.rawSearchResponse.set(null);
      return;
    }

    this.search = true;
    this.loading.set(true);

    const selectedMethod = this.filtersForm.value.method as SearchMethod;
    const method = this.searchMethods.includes(selectedMethod) ? selectedMethod : 'v5';
    this.brapciApiService.search<unknown>(term, filters, method).subscribe({
      next: (response) => {
        const normalizedResults = this.normalizeApiResponse(response);
        const filters = this.normalizeFilters(response);
        this.loading.set(false);
        this.rawSearchResponse.set(response);
        this.apiResults.set(normalizedResults);
        this.filterSources.set(filters.sources);
        this.filterAuthors.set(filters.authors);
        this.filterKeywords.set(filters.keywords);

        if (!normalizedResults.length) {
          console.warn('[search-articles] Nenhum resultado exibivel apos normalizacao', response);
        }
      },
      error: (error) => {
        console.error('[search-articles] Erro na consulta da API', error);
        this.loading.set(false);
        this.apiResults.set([]);
        this.filterSources.set([]);
        this.filterAuthors.set([]);
        this.filterKeywords.set([]);
        this.rawSearchResponse.set({ error: 'Erro ao consultar a API' });
      },
    });
  }

  private normalizeFilters(response: unknown): {
    sources: unknown[];
    authors: unknown[];
    keywords: unknown[];
  } {
    if (!response || typeof response !== 'object') {
      return { sources: [], authors: [], keywords: [] };
    }

    const root = response as Record<string, unknown>;
    if (!root['filters'] || typeof root['filters'] !== 'object') {
      return { sources: [], authors: [], keywords: [] };
    }

    const filters = root['filters'] as Record<string, unknown>;

    return {
      sources: this.asArray(filters['sources']),
      authors: this.asArray(filters['authors']),
      keywords: this.asArray(filters['keywords']),
    };
  }

  public asArray(value: unknown): any[] {
    if (Array.isArray(value)) {
      return value;
    }
    if (value && typeof value === 'object') {
      return Object.entries(value as Record<string, unknown>).map(([key, count]) => ({
        key,
        count,
      }));
    }
    return [];
  }
  selectAllWorks() {
    const response = this.rawSearchResponse() as any;
    const works = this.asArray(
      response && typeof response === 'object' && 'works' in response ? response.works : [],
    );
    const ids = works
      .map((work: any) => {
        if (work && typeof work === 'object' && 'id' in work) {
          return Number(work.id);
        }
        return Number.NaN;
      })
      .filter((id: number) => Number.isFinite(id) && id > 0);

    this.basketService.addMany(ids);
  }

  private normalizeApiResponse(response: unknown): unknown[] {
    if (Array.isArray(response)) {
      return response;
    }

    if (response && typeof response === 'object') {
      const data = response as Record<string, unknown>;
      if (Array.isArray(data['works'])) {
        return data['works'];
      }

      if (Array.isArray(data['results'])) {
        return data['results'];
      }

      if (Array.isArray(data['items'])) {
        return data['items'];
      }

      if (Array.isArray(data['data'])) {
        return data['data'];
      }
    }

    return [];
  }
}
