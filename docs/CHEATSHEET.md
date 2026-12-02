# Angular 22 cheat sheet

```ts
// Signals
count = signal(0);                     count.set(1);  count.update(v => v + 1);
double = computed(() => this.count() * 2);
selected = linkedSignal(() => this.items()[0]);
effect(() => console.log(this.count()));

// Component API
name = input<string>('');   id = input.required<number>();
saved = output<string>();   value = model(0);

// DI
private http = inject(HttpClient);

// Resource
user = resource({ params: () => ({ id: this.id() }),
                  loader: ({ params, abortSignal }) => fetch(`/api/${params.id}`, { signal: abortSignal }).then(r => r.json()) });
users = httpResource<User[]>(() => '/api/users');
```

```html
@if (user(); as u) { {{ u.name }} } @else { Loading… }
@for (t of todos(); track t.id) { <li>{{ t.title }}</li> } @empty { <li>Nothing</li> }
@switch (status()) { @case ('ok') { ✔ } @default { ? } }
@let total = price() * qty();
@defer (on viewport) { <heavy-chart /> } @placeholder { <p>…</p> }
```

| Command | Purpose |
|---|---|
| `ng new app` | create workspace |
| `ng g c name` / `ng g s name` | component / service |
| `ng serve` | dev server |
| `ng test` | unit tests (Vitest) |
| `ng build` | production build |
| `ng update @angular/core @angular/cli` | upgrade |
