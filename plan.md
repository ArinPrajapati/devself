
## DevShelf (Auth-less + LocalStorage)

---

### 🎯 Goal

Create a **fully functional DevShelf** web app that:

* Stores data in **LocalStorage** (per user/browser)
* Lets users **add, tag, search, and manage** dev resources
* Can later plug into a backend or extension seamlessly

---

## ✅ Features (v1: Local Mode)

### ➕ Add Resource

* Paste a link → auto-scrapes metadata (title + description)
* Add tags (comma-separated or multi-select)
* Optional notes

### 📋 View Resources

* List or card view with title, tags, notes, link
* Save all data to LocalStorage

### 🔍 Search & Filter

* Filter by tags
* Search by title/description/notes

### 📝 Edit / ❌ Delete Resource

* Edit title, tags, note
* Remove resource

---

## 🗂️ Folder Structure (Next.js App Dir)

```
devshelf/
├── app/
│   ├── page.tsx             # Home / Dashboard
│   └── add/page.tsx         # Add Resource Page
├── components/
│   ├── ResourceCard.tsx
│   ├── TagFilter.tsx
│   ├── SearchBar.tsx
│   └── AddForm.tsx
├── lib/
│   └── scraper.ts           # Metadata scraper
│   └── localstorage.ts      # Wrapper for localStorage ops
├── styles/
├── tailwind.config.js
└── package.json
```

---

## 🧠 Resource Model (in localStorage)

Each saved resource looks like:

```ts
interface Resource {
  id: string;
  url: string;
  title: string;
  description?: string;
  tags: string[];
  notes?: string;
  createdAt: string;
}
```

Stored under a single key:

```ts
localStorage.setItem("devshelf-resources", JSON.stringify([...]))
```

---

## 🪄 Metadata Scraper (Server Component or Route)

In `/lib/scraper.ts`:

```ts
import axios from 'axios';
import * as cheerio from 'cheerio';

export async function scrapeMetadata(url: string) {
  try {
    const { data } = await axios.get(url);
    const $ = cheerio.load(data);
    const title = $('title').text();
    const description =
      $('meta[name="description"]').attr('content') ||
      $('meta[property="og:description"]').attr('content') || '';
    return { title, description };
  } catch (error) {
    console.error("Metadata scrape failed", error);
    return { title: url, description: '' };
  }
}
```

You can call this from a **Next.js API route** or directly from a **React Server Component** if needed.

---

## 🧾 Core UI Components

* `AddForm` → Input for URL, tags, notes → calls scraper → saves to LocalStorage
* `ResourceCard` → Displays a single saved resource
* `TagFilter` → List of tags to filter on
* `SearchBar` → Free-text search box

---

## 🧩 Optional Phase 2

* Save/Import/Export JSON
* Light/Dark mode
* Sort (by date, title)
* Mobile layout
* Chrome extension: sends current tab URL to web app via `postMessage` or backend (optional)

---

## 🛠️ Next Steps for You

1. **Scaffold the project** with `npx create-next-app@latest devshelf --app`
2. Set up **Tailwind CSS**
3. Create:

   * `useLocalResources()` hook → get, add, update, delete in LocalStorage
   * `AddResourceForm` component
   * `ResourceList` + filter/search
4. Hook up the **metadata scraper** as a `GET /api/scrape?url=...` route
5. Style the dashboard 🖼️

