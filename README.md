# hostcv

My CV as a website. All of the content comes from one file, [`src/data/resume.json`](src/data/resume.json). The page prints to the same one-page US Letter layout as the original PDF.

Inspired by [BartoszJarocki/cv](https://github.com/BartoszJarocki/cv).

## Run it

```bash
pnpm install
pnpm dev     # http://localhost:3000
pnpm build   # production build, also checks resume.json
```

## Host it with PM2

[`ecosystem.config.mjs`](ecosystem.config.mjs) serves the production build at http://localhost:7083. Change the port there.

```bash
pnpm build
pm2 start ecosystem.config.mjs
pm2 save      # remember it for the next `pm2 resurrect`
```

After editing the CV, rebuild and restart:

```bash
pnpm build && pm2 restart hostcv
```

It listens on 127.0.0.1 only, so other devices cannot reach it directly. Put a reverse proxy or tunnel in front of it, or remove the `--hostname` option to open it to your network.

## Update the CV

Edit `src/data/resume.json`. The page title, description, icon and search engine data follow from it.

With `pnpm dev` running, the open page updates when you save the file. If a key is misspelled or a required value is missing, the browser shows an error that says where, and the page comes back once it is fixed. `pnpm build` fails with the same message, so a broken CV cannot be deployed.

| Key | What it does |
| --- | --- |
| `name`, `title` | The two lines at the top |
| `contact` | `location`, `email` and `phone` are optional. Remove one to hide it. |
| `contact.links` | More contact links: `{ "label": "GitHub", "url": "https://..." }` |
| `siteUrl` | Optional. The address the site is deployed at, used for the canonical link. |
| `sections` | Shown in the order they are listed. Add, remove or reorder them freely. |

Each section has a `heading` and one or more of these. A section with no content is left off the page.

```jsonc
{ "heading": "About Me", "text": "A paragraph." }

{
  "heading": "Professional Experience",
  "experience": [
    {
      "company": "Company",
      "url": "https://example.com", // optional, links the name
      "location": "Remote", // optional
      "title": "Role",
      "titleSmallCaps": true, // optional
      "start": "July 2025",
      "end": "Present", // optional, leave it out to show only the start
      "highlights": ["What you did"]
    }
  ]
}

{
  "heading": "Education",
  "education": [
    { "school": "School", "degree": "Degree", "field": "Subject", "start": "2019", "end": "2023" }
  ]
}

{ "heading": "Additional Information", "list": [{ "label": "Top Skills", "text": "..." }] }
```

The comments above are only for explanation. JSON itself does not allow comments.

Names and headings are written normally in the JSON and capitalized by the stylesheet.

## Switch to another CV

`saved-cvs/` holds complete copies of `resume.json` that the site does not use. To show one, copy it over `src/data/resume.json`. That replaces the current CV, so save a copy of it in `saved-cvs/` first.

For example:

```bash
cp saved-cvs/anoy-roy-chowdhury.json src/data/resume.json
```

## Save as PDF

Press ⌘K (Ctrl+K), or the Menu button, and choose "Print or save as PDF". Turn off "Headers and footers" in the print dialog for a clean page.
