# Publishing AI in travel

Jeremy captures voice notes as ideas come up. In one 30-minute session each week, record two upright videos of 45–90 seconds. The editor captions each video for TikTok and LinkedIn and puts Jeremy’s main point in the LinkedIn post for people who read rather than watch. Use LinkedIn while Jeremy has no TikTok account. Set `TRAVEL_TIKTOK_PROFILE_URL` to the actual public profile and rebuild when it launches.

Keep raw recordings, unpublished transcripts and comms notes in the editorial team's private workspace. This folder is for public-safe copy only. Jeremy approves each edit against the recording. Apply the sharing boundaries agreed with Travel Counsellors comms. AI may tidy a transcript. Jeremy’s commentary, articles and replies come from him.

## Add a piece

Create an MDX file here. Its filename becomes `/blog/<filename>`; use a new slug for an expanded article so the original video link keeps working. Start with the following frontmatter and replace the empty fields before publication.

```yaml
---
title: ""
summary: ""
publishedAt: ""   # Quoted YYYY-MM-DD
format: video
pillar: inside-the-work
approved: false
linkedin: ""
tiktok: ""
---
```

Use `inside-the-work`, `this-weeks-news` or `how-to`. Paste Jeremy’s approved reading version below the frontmatter. Enter the public URL of the actual recording on LinkedIn, TikTok or both. Only set `approved: true` after Jeremy signs off and the piece is ready to appear on the site. The publication date is a label, not a scheduler. The build publishes approved pieces to the series index, homepage, article routes and RSS. It omits drafts everywhere.

Once a month, choose a recording that drew a useful response from people in travel. Set `format: article` on its new entry and use the editor-prepared, Jeremy-approved article of around 900 words. Keep the source recording links. Publish the article on the site and LinkedIn. Add its optional `linkedinArticle` URL to link to the LinkedIn reading version separately from the original recording. For trade-press-first pieces, wait for the outlet to publish, then set `canonical` to that original article URL before publishing the agreed version here.

## Quarterly review

Review the last three months together. Note the travel roles represented among followers and commenters, questions from travel leaders asking for advice, and invitations for talks, podcasts or press. Bring a few examples of the conversations that led somewhere. Use those to choose the next recordings. Check that Jeremy's weekly contribution still fits roughly 90 minutes.
