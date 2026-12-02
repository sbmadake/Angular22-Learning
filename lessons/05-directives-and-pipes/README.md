# Lesson 05 – Directives & Pipes

## Theory
- **Directives** add behaviour to existing elements. *Attribute directives* change appearance/behaviour (`[class.x]`, custom `appHighlight`). Structural directives (`*ngIf`, `*ngFor`) have been replaced by built-in control flow.
- **Host bindings/listeners** are declared in the `host` metadata object.
- **Pipes** transform values in templates: `date`, `currency`, `uppercase`, `async`, `json`, `slice`, `percent`. Custom pipes are pure by default (re-run only when input changes).

## Practical
`code/highlight.directive.ts` – hover highlight directive using signals + `host`.
`code/truncate.pipe.ts` – custom pure pipe.

Usage:
```html
<p appHighlight="lightyellow">Hover me</p>
<p>{{ longText | truncate: 20 }}</p>
```

## Exercises
1. Build `appAutofocus` that focuses its element after render (`afterNextRender`).
2. Write a `timeAgo` pipe.
3. Compose two directives on one element using `hostDirectives`.

## Quiz
1. Why are pipes pure by default? *(performance – only run on input change)*
2. Where do you declare host listeners in modern Angular? *(the `host` property)*
