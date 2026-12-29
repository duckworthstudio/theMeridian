# The Meridian: site + admin (Cloudflare Pages + Sanity)

## Run the site on your computer
    node build.mjs        # builds the site into /dist
    npx serve dist        # open http://localhost:3000   (forms need step 4 below)

## 1. Create the Sanity project (once)
1. Go to sanity.io/manage, create a project, copy the **Project ID**. Keep the dataset name `production` (public).
2. Put the ID in `studio/project.js` and in `site.config.json` (`sanity.projectId`).

## 2. Open the admin (Studio)
    cd studio
    npm install
    npm run dev           # http://localhost:3333, sign in with the same account
    npm run deploy        # puts it online at yourname.sanity.studio
Menu: Stories, Videos (Watch), Jobs, Authors, Subscribers, Contact messages.
Invite your team in sanity.io/manage > Members.

## 3. Tokens (never put these in the website code or GitHub)
sanity.io/manage > API > Tokens > Add token > permission **Editor**. Copy it once.

## 4. Test the forms locally
    cp .dev.vars.example .dev.vars     # then fill in the three values
    npx wrangler pages dev dist        # open the address it prints

## 5. Go live on Cloudflare Pages (connect your GitHub repo, not a zip upload: the /functions folder must be included)
Build command `node build.mjs`, output folder `dist`. Environment variables:
`SANITY_PROJECT_ID`, `SANITY_DATASET` = production, `SANITY_WRITE_TOKEN` (choose Encrypt), `SITE_URL`, `NODE_VERSION` = 20.

## 6. Rebuild the site when you publish
Cloudflare Pages > Settings > Builds > Deploy hooks > create one and copy the URL.
Sanity manage > API > Webhooks > Create: that URL, dataset production, trigger on create, update, delete,
filter `_type in ["post","video","job","author"]`.
Jobs disappear after their closing date on the next rebuild.

## 7. Check your subscribers are private
In a private browser window open
`https://YOUR_PROJECT_ID.apicdn.sanity.io/v2024-01-01/data/query/production?query=*[_type=="subscriber"]`
It must say `"result":[]`. Then sign in to Studio > Subscribers to see the real list.

## Export subscribers
    SANITY_PROJECT_ID=xxxx SANITY_TOKEN=yyyy node scripts/export-subscribers.mjs     (creates subscribers.csv)
On Windows PowerShell: `$env:SANITY_PROJECT_ID="xxxx"; $env:SANITY_TOKEN="yyyy"; node scripts/export-subscribers.mjs`

The site shows the sample stories until Sanity has at least one published story.
