# Lightweight Java User Group München

Open [index.html](index.html) in a browser. The site can be served directly from the repository root. All assets use relative paths and live here, including the font. No build, third-party scripts or API credentials are required.

## Publishing on GitHub Pages

1. Push this repository's `main` branch to the GitHub repository that will host the site.
2. In **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The empty `.nojekyll` file lets Pages serve the files as written.
3. Check both the homepage and the event archive at the Pages URL. Try a search for “Java 21” and follow a Meetup link.
4. When ready to switch the live site, verify domain ownership on GitHub and add `www.ljugminga.org` in **Settings → Pages → Custom domain**. Pull the commit GitHub creates with the `CNAME` file.
5. Update the DNS record for `www` to a CNAME pointing to `OWNER.github.io`, using the actual GitHub account or organization name. Save the previous record for rollback. Check the apex domain separately if it also serves the old site. Enable **Enforce HTTPS** when available and verify the site again.

See GitHub's [publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Updating events

The archive is a snapshot. Upcoming events and registration are managed on [Meetup](https://www.meetup.com/lightweight-java-user-group-munchen/events/).

- In [events.html](events.html), copy the first list item inside `ul.entries` and update its date, Meetup URL, talk title and speaker. Keep entries newest first. Use `YYYY-MM-DD` for the machine-readable date and update the displayed date too. Leave out the link or speaker if unknown.
- The year menu and matching event count come from those entries. The full list is readable with JavaScript disabled.
- In [index.html](index.html), update the three recent event cards separately. Each card has a Meetup link, poster, date, title and venue. The `rocket`, `chip` and `coffee` classes select different sections of the same image.
- The homepage member count is a rounded figure. Check it periodically against Meetup.

## Sources and assets

The 107 historical records from 2013 through 2025 came from the [original LJUG site](https://www.ljugminga.org/). The three 2026 events and community links came from the [group's Meetup listing](https://www.meetup.com/lightweight-java-user-group-munchen/). [doubleSlash](https://www.doubleslash.de/unternehmen/presse/termine/detail/meetup-von-messbar-zu-machbar-schneller-liefern-mit-dora-metriken-short-lived-branches-und-gitops/) lists the June speakers.

The [artwork notes](ARTWORK.md) include the prompts for the illustrations. The local Inter Latin variable font is from Fontsource and is distributed under the [SIL Open Font License](assets/inter-LICENSE.txt).
