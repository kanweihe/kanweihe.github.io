# Kanwei He

Personal research website built with Jekyll for GitHub Pages. Fonts, illustrations and styles are local. Building the site requires no Node installation or third-party Jekyll plugins.

## Local preview

From the repository root, with Jekyll installed, run `jekyll serve` and open [the local site](http://localhost:4000/). Run `jekyll build --safe` to generate the static files in `_site/`.

## Optional Google Analytics 4

Set `ga4_measurement_id` in `_config.yml` to the public `G-` ID of the website's [GA4 web data stream](https://support.google.com/analytics/answer/12270356). Leave it empty to disable analytics. Never put passwords or API secrets in this repository.

The Google tag loads only on the configured HTTPS origin after the visitor opts in. Both languages share one choice, adjustable through **Cookie settings** in the footer. Local previews and offline copies do not send data. The tag disables advertising personalization and Google signals. The page URL uses the published path and the referrer is limited to the origin.

| Event | What it measures |
| --- | --- |
| `page_view` | A page load after consent, including blogs and individual publications |
| `publication_click` | A publication overview, paper, code or benchmark link. Both languages share the same `publication_id` and `resource_type` values. |
| `cv_click` | A click on the CV link |
| `project_click` | A click from the homepage to a project site |

The three click events include `link_url`. Click counts do not prove a download finished or a destination loaded. Check **Realtime** after opting in. For reporting by paper and resource, register `publication_id` and `resource_type` as event-scoped custom dimensions in GA4. Enhanced measurement may also report generic `click` and `file_download` events. Count the named events above separately.

## Languages

English is the default at `/`. Simplified Chinese pages use the same paths under `/zh/`. The language link matches pages by URL and works without JavaScript. Internal links stay in the current language, so refreshing or sharing a URL preserves the language. The site does not redirect based on browser settings.

Edit labels in `_data/i18n/en.yml` and `_data/i18n/zh.yml`. Profile translations live under the corresponding `zh` keys in `_data/profile.yml`. The home page introduction and closing paragraph are in `_layouts/home.html`.

For a new publication or blog post, create the English page first. Add its translation at `zh/<same-path>/index.md` with the same `layout` and `nav`, set `lang: zh`, then translate `title`, `summary`, tags and body. Only the English source carries `content_type`, dates, author lists, venue, status and resource links. Both languages share the images, so use `relative_url` with the original image path in the translated article. If there is no matching translation, lists link to the original and the article hides the language switch.

## Home page

- `_data/profile.yml` contains the names, contact links, PhD notice, photos, education, research interests and lab experience. Set `phd_notice` to an empty string to hide the notice.
- Add project links under `projects` in the same file. Each has an English `title`, a Chinese `zh` title and a shared `url`. The text list is visible in the left margin on wide screens, opens beside the page on laptops and sits below the contact links on smaller screens.
- The first entry in `snapshots` is the opening photograph. Each entry has a site-relative `src`, descriptive `alt`, a short `caption` and an optional CSS `position` to adjust the crop. If there are no entries, the portrait in `photo` is used.
- `_layouts/home.html` contains the introduction and the links to the lab and volleyball stories. The research experience section automatically links to the newest blog entry tagged `CoRoLab`.
- The navigation keys `publications`, `blogs` and `volleyball` match their URL paths.

## Publications

Copy a folder under `publications/`, give it a new slug, then edit `index.md`. Keep the fields `layout: publication`, `nav: publications`, `lang: en` and `content_type: publication`.

The full list sorts by ascending `order`. The home page shows the two most recent entries by `date` (YYYY-MM-DD) or `year`. Within a year, dated entries come first and ties use ascending `order`. Set `year`, `title`, `authors`, `venue`, `status` and `summary` in the front matter. Write the overview in Markdown beneath it.

- `short_venue` is optional and overrides the long venue name in lists.
- `illustration` is optional. The existing drawings in `assets/images/` use a 360 × 230 viewBox.
- Set `paper_url`, `code_url` and `benchmark_url` only when a resource is available. A shared code and benchmark URL appears as one link.

## Blog and volleyball

Each blog entry lives in `blogs/<slug>/index.md` with its pictures in a sibling `pictures/` directory. Follow the front matter in `blogs/corolab-research-experience/index.md`. The blog index sorts by descending date. The home page shows the two newest posts in a separate section. Use a site-relative path for the cover and relative paths for photos in the article.

For Chinese blog and publication titles, set `title_break` to the character position of a phrase boundary, or use a list such as `[7, 14, 21]` for longer titles. The title stays on one line when it fits and wraps between phrases on narrower screens.

Edit the volleyball story in `volleyball/index.md` and `zh/volleyball/index.md`. Both use `_layouts/volleyball.html`. The Liverpool clip uses `volleyball/liverpool-web.mp4` and a poster in a 9∶16 frame. The home photo viewer also uses images from the lab post and the volleyball folder. Check `snapshots` before renaming those files.

## Design

Shared templates live under `_layouts/` and `_includes/`. Edit the colour palette, typography and responsive rules in `assets/css/main.css`. The local Newsreader, DM Sans and Caveat files use the SIL Open Font License. Their license files are in `assets/fonts/`.

JavaScript in `assets/js/main.js` adds the theme switcher, mobile menu and photo controls. With JavaScript off, the navigation and first photograph remain visible.
