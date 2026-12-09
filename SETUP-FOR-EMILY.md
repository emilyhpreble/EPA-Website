# How to edit the website

You don't need to install anything. Every change happens through Claude, in the **EPA MASTER WEBSITE** project on claude.ai.

## Where things live

| Thing | Where |
| --- | --- |
| The code | GitHub: [emilyhpreble/EPA-Website](https://github.com/emilyhpreble/EPA-Website) |
| Hosting | Vercel. Every change to the `main` branch goes live in about two minutes |
| Domain and DNS | Wix (Domains > Manage DNS Records) |
| Email | Google Workspace (not affected by website changes) |
| Inquiries | HoneyBook, through the form on Contact and Services |

## How a change goes live

1. Tell Claude what you want in the project: *"Change the home page headline to X"* or *"Add a testimonial from Jane Smith."*
2. Claude makes the change on a separate branch and opens a pull request.
3. Vercel builds a **preview link** for that pull request. Open it and check the change on your phone and laptop.
4. When you're happy, tell Claude to merge it. The live site updates in about two minutes.

Nothing reaches the live site until you approve it.

## If you ever want to work on your own computer

Ask Claude to walk you through it. You'll need Git and Node installed, then:

```bash
git clone https://github.com/emilyhpreble/EPA-Website.git
cd EPA-Website
npm install
npm run dev
```

The site runs at http://localhost:3000.
