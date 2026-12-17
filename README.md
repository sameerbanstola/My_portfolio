# Sameer Banstola – Portfolio

A responsive personal portfolio website built with plain **HTML, CSS and JavaScript**. There are no frameworks, no build step and no dependencies to install.

## Sections

Home · About · Education · Skills · Projects · Hobbies (movie recommendations) · Contact · closing name page

Highlights: full-screen slide navigation (mouse wheel, trackpad, touch swipe, arrow keys, dots and the top menu), a custom cursor, an interactive project accordion with an "Add project" form, a movie carousel with a random pick, a treasure-chest contact section and an animated closing page.

## Project structure

```
.
├── index.html          Page structure and content
├── css/
│   └── style.css       All styling, responsive layouts and animations
├── js/
│   └── script.js       Site settings (name, bio, projects, movies) and all interactions
├── assets/
│   └── images/         Photos, movie posters, owl and chest images
└── README.md
```

## Run it locally

Open `index.html` in any modern browser (double-click it). To use a local server instead:

```bash
# Python
python3 -m http.server 8000
# then open http://localhost:8000
```

The site loads its fonts (Plus Jakarta Sans, JetBrains Mono, Noto Serif JP) from Google Fonts, so it needs an internet connection to show them exactly. Without one it falls back to system fonts.

## Deploy with GitHub Pages

1. Push these files to the root of your repository.
2. In the repository go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute your site is live at `https://<your-username>.github.io/<repository-name>/`.

All paths in the project are relative, so it works from a sub-folder URL like this.

## Editing your content

Everything you are likely to change is at the top of `js/script.js`:

| What | Where |
| --- | --- |
| Name, bio, email, photos, social links | `CONFIG` |
| Projects | `PROJECTS` (title, description, tags, `link`, `repo`, optional `image`) |
| Show / hide the "Add project" button | `PROJECT_SETTINGS.allowAdd` (set to `false` before publishing) |
| Education | `EDU` |
| Skills | `SKILL_GROUPS` |
| Movies | `HOBBY.movies` |

Images live in `assets/images/`. To use a new image, put the file in that folder and point to it, for example `image: "assets/images/my-project.jpg"`.

Projects added through the on-page form are saved only in the visitor's own browser (localStorage). To show a project to everyone, add it to `PROJECTS`.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop, tablet and mobile.
