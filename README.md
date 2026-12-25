# A Little Christmas Magic from Alexander — Vercel deployment

This is the same interactive 2026 Christmas experience, ready for independent static hosting. It does not require Supabase, a database, a server, an API key, npm, or environment variables. Names and choices are processed only in the visitor's browser.

## Deploy with GitHub and Vercel

1. Extract the ZIP. All website files are directly inside it (no subfolders).
2. On GitHub, create a new repository, for example `christmas-by-alexander`.
3. Open the repository and use Add file > Upload files. For a new empty repository, click the link to upload an existing file. Drag all the extracted files into the upload area, not the ZIP itself. Commit the files. Ensure index.html is visible at the top level.
4. In Vercel, select Add New > Project, import your new GitHub repository, and give the project a suitable name.
5. Framework Preset: Other. Root Directory: repository root. Build and Install commands: empty (the provided vercel.json skips both). Output Directory: . (the repository root). Do not enter environment variables.
6. Click Deploy. Use the actual production URL Vercel provides; the website's Share button automatically shares the domain it is running on.

## Link preview (optional)

For best compatibility with WhatsApp link previews, once the production URL is known, open index.html in GitHub and replace the og:image value /status.jpg with the full production URL followed by /status.jpg. Commit the change to trigger a redeployment. This is only for social link preview imagery; it does not affect the experience.

## Test locally

Open a terminal in the folder and run python -m http.server 8000 if Python is installed. Visit http://localhost:8000 in your browser.

This export does not publish or change the original hosted website.
