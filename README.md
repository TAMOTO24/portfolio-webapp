# Olexandr Levkovich — Portfolio

A personal portfolio for an AI creator and full-stack developer. The site showcases skills, web projects, and AI videos, and includes a contact form for new opportunities.

## Features

- Home page with a personal introduction and tech stack
- Case Studies page with projects, repository links, and a video gallery
- Video playback in the Case Studies gallery
- Get in Touch page with a contact form and social links

## Technologies

Next.js 16, React 19, TypeScript, CSS, and Resend for email delivery.

## Getting started

You will need Node.js 20.9 or newer and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To send messages through the contact form, create a `.env.local` file in the project root and enter your values.

```dotenv
RESEND_API_KEY=your_resend_api_key
EMAIL_USER=your_email@example.com
```

Email delivery requires a configured Resend account.

## Project video

[Watch the existing project video](public/videos/5.mp4)

<!-- Replace the link above with your own video link.
For an inline GitHub player, upload your video to a GitHub issue or pull request
comment and paste the generated attachment URL on its own line here.
You can cancel the comment without posting it. -->

To show an inline player on GitHub, attach your video to an issue or pull request comment, copy the generated attachment URL, and paste it on a line by itself in this section. You can also replace the link above with a link to any hosted video.

## Project structure

```text
src/app/                    Pages, shared layout, and styles
src/app/action/mailer.ts    Email delivery through Resend
src/components/Header/      Navigation
public/videos/             Video files
public/images/             Project images
public/icons/              Icons
```

## Checks and production build

```bash
npm run lint
npm run build
npm run start
```
