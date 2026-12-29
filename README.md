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

## Portfolio demo

[![Watch the portfolio demo](public/images/portfolio-preview.jpg)](public/videos/portfolio-demo.mp4)

[Watch the portfolio demo](public/videos/portfolio-demo.mp4)

<!-- For an inline GitHub player, upload public/videos/portfolio-demo.mp4 to an issue or pull
request comment, then replace the thumbnail and link above with the generated
https://github.com/user-attachments/assets/... URL on a line by itself. -->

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
