# Шрифты проекта

## Montserrat

Загружается автоматически из Google Fonts через Next.js Font API.

## Buyan

Локальный шрифт для заголовков. Файлы скопированы из проекта Alfabulls.

### Файлы в папке:

- `BuyanThin.ttf` (weight: 100)
- `BuyanRegular.ttf` (weight: 400)
- `BuyanBold.ttf` (weight: 700)

### Источник:

Скопировано из `/home/dzianis/Projects/alfabulls/public/fonts/`

### Использование:

```tsx
// В Tailwind классах
<h1 className="font-buyan">Заголовок</h1>

// Или через CSS переменную
font-family: var(--font-buyan);
```
