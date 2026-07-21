# Course Player Page Styles

This file describes the styles for each major section and text type on the course player page.
It also includes the requested `root`, `root_container`, and `wrapper` class styles.

---

## Root Classes

### `root`
Use this on the page root element.

```css
.root {
  min-height: 100vh;
  width: 100%;
  background: #f8fafc;
  color: #111827;
  font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  display: flex;
  flex-direction: column;
}
```

- `background`: light neutral page background.
- `color`: dark foreground text.
- `display`: vertical stack for the whole page.

### `root_container`
Wrap the page content in this container.

```css
.root_container {
  width: 100%;
  max-width: 1280px;
  margin-left: auto;
  margin-right: auto;
  padding: 2rem 1.25rem;
}
```

- `max-width`: keeps content centered.
- `padding`: comfortable spacing on mobile and desktop.

### `wrapper`
Use this for the main layout area that splits the left content from the sidebar.

```css
.wrapper {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr;
}

@media (min-width: 1024px) {
  .wrapper {
    grid-template-columns: 3fr 1fr;
    gap: 2rem;
  }
}
```

- `grid-template-columns`: single column mobile, two columns desktop.
- `gap`: spacing between sections.

---

## Core text style tokens

### Titles and headings

```css
.page-title {
  font-size: 2rem;
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 0.75rem;
  color: #111827;
}

.section-title {
  font-size: 1.125rem;
  line-height: 1.35;
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: #111827;
}
```

- Use `page-title` for the top page heading.
- Use `section-title` for every section heading like `Course Materials`, `Course Progress`, `Comments`, and `Desktop View` / `Mobile View` labels.

### Section subtitles / helper text

```css
.section-subtitle {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #4b5563;
  margin-bottom: 1rem;
}

.label-text {
  font-size: 0.875rem;
  font-weight: 600;
  color: #6b7280;
}
```

- `section-subtitle`: explanatory text under headings.
- `label-text`: small labels like status pills, timeline labels, and metadata.

### Body text

```css
.body-text {
  font-size: 1rem;
  line-height: 1.75;
  color: #475569;
}
```

- `body-text` is for paragraphs and description text.
- Use `body-text` for bullet text and content descriptions.

### Small / muted text

```css
.small-text {
  font-size: 0.85rem;
  line-height: 1.6;
  color: #64748b;
}
```

- Use for timestamps, note text, and helper copy.

---

## Section styles

### Breadcrumb / page navigation

```css
.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 1.5rem;
}

.breadcrumbs li {
  list-style: none;
}

.breadcrumbs li + li::before {
  content: ">";
  margin: 0 0.5rem;
  color: #9ca3af;
}
```

- Keep this text subtle and small.
- Align it above the page title.

### Player hero card

```css
.player-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 2px 20px rgba(15, 23, 42, 0.06);
}

.player-card__video {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #0f172a;
}

.player-card__info {
  padding: 1.5rem;
}

.player-card__title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #111827;
}

.player-card__description {
  font-size: 1rem;
  color: #475569;
  margin-bottom: 1rem;
}
```

- The hero card should feel elevated and distinct.
- Use soft borders and a white background.

### Course materials section

```css
.section-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 1.5rem;
  padding: 1.5rem;
}

.section-card + .section-card {
  margin-top: 1.5rem;
}

.section-list {
  display: grid;
  gap: 1rem;
}

.section-list-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border-radius: 1rem;
  background: #fafafa;
  border: 1px solid #f1f5f9;
}

.section-list-item__title {
  font-size: 1rem;
  font-weight: 600;
  color: #111827;
}

.section-list-item__meta {
  font-size: 0.875rem;
  color: #6b7280;
}
```

- Make each material item a light card with padding.
- Keep text clear and separated.

### Progress section

```css
.progress-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 1.5rem;
  padding: 1.5rem;
}

.progress-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 1rem;
}

.progress-title {
  font-size: 1rem;
  font-weight: 700;
  color: #111827;
}

.progress-text {
  font-size: 0.9rem;
  color: #475569;
}

.progress-bar {
  width: 100%;
  height: 0.75rem;
  border-radius: 9999px;
  background: #e2e8f0;
  overflow: hidden;
  margin-top: 1rem;
}

.progress-bar__fill {
  width: 56%;
  height: 100%;
  border-radius: 9999px;
  background: linear-gradient(90deg, #2563eb, #9333ea);
}
```

- Use a soft grey track and a bright blue/purple fill.
- Add a headline and supporting text.

### Comments / discussion section

```css
.comments-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 1.5rem;
  padding: 1.5rem;
}

.comment-item {
  display: grid;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: 1rem;
  background: #f8fafc;
}

.comment-item + .comment-item {
  margin-top: 1rem;
}

.comment-author {
  font-size: 0.95rem;
  font-weight: 700;
  color: #111827;
}

.comment-text {
  font-size: 0.95rem;
  line-height: 1.75;
  color: #475569;
}

.comment-meta {
  font-size: 0.85rem;
  color: #6b7280;
}
```

- Each comment is a small light block with space between entries.
- Keep author and meta text easy to scan.

### Sidebar panel

```css
.sidebar-card {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 1.5rem;
  padding: 1.5rem;
}

.sidebar-label {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #64748b;
  margin-bottom: 0.75rem;
}

.sidebar-value {
  font-size: 1rem;
  font-weight: 700;
  color: #111827;
}

.sidebar-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem 0;
  border-bottom: 1px solid #e5e7eb;
}

.sidebar-row:last-child {
  border-bottom: none;
}
```

- Keep the sidebar visually consistent with other cards.
- Use small label text and strong values.

### Button style

```css
.button-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9rem 1.35rem;
  border-radius: 9999px;
  background: #2563eb;
  color: #ffffff;
  font-weight: 700;
  font-size: 0.95rem;
  border: none;
  cursor: pointer;
}

.button-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.9rem 1.35rem;
  border-radius: 9999px;
  background: #f8fafc;
  color: #0f172a;
  font-weight: 700;
  font-size: 0.95rem;
  border: 1px solid #cbd5e1;
  cursor: pointer;
}
```

- Use primary button for important actions.
- Use secondary button for passive actions.

---

## Recommended HTML / component structure

This is a suggested structure for the page, with the style classes attached.

```html
<div class="root">
  <div class="root_container">
    <nav class="breadcrumbs">...</nav>
    <header class="page-header">
      <h1 class="page-title">Course Player</h1>
      <p class="section-subtitle">Course Player UI for mobile and desktop; includes player, materials, progress, and comments.</p>
    </header>

    <div class="wrapper">
      <main>
        <section class="player-card">
          <div class="player-card__video"></div>
          <div class="player-card__info">
            <h2 class="player-card__title">Starting SEO as your Home-Based Business</h2>
            <p class="player-card__description">Lecture content, progress controls, and mobile-friendly sticky layout.</p>
          </div>
        </section>

        <section class="section-card">
          <h2 class="section-title">Course Materials</h2>
          <div class="section-list">...</div>
        </section>

        <section class="progress-card">
          <div class="progress-heading">
            <h2 class="progress-title">Course Progress</h2>
            <p class="progress-text">56% complete</p>
          </div>
          <div class="progress-bar"><div class="progress-bar__fill"></div></div>
        </section>

        <section class="comments-card">
          <h2 class="section-title">Comments</h2>
          <div class="comment-item">...</div>
        </section>
      </main>

      <aside class="sidebar-card">
        <div class="sidebar-label">Course details</div>
        <div class="sidebar-row">...</div>
      </aside>
    </div>
  </div>
</div>
```

- This structure uses the `root`, `root_container`, and `wrapper` classes exactly as requested.
- Each section uses a clear card pattern and text hierarchy.

---

## Text style summary

- `page-title`: large bold page heading.
- `section-title`: medium bold section heading.
- `section-subtitle`: smaller descriptive text under headings.
- `body-text`: paragraph and prose content.
- `label-text`: small label / status text.
- `small-text`: muted helper text.

Use these text classes consistently in your page markup.
