# Long Distance Valentine

A single-page, state-machine-driven Valentine experience for long-distance relationships. The app uses the Next.js App Router, Tailwind CSS, and Framer Motion to guide visitors through playful yes/no narratives with intentional motion.

## Features

- Finite state machine stored in a global React context with `dispatchScene` transitions
- Animated scene renderer with Framer Motion cross-fades
- Dedicated YES and NO storylines that stay light-hearted and distance-aware
- Accessible controls with keyboard-friendly buttons and constrained slider interactions
- Custom particle-lit backdrop and oversized romantic layouts tuned for desktop and mobile

## Development

```bash
npm install
npm run dev
```

- Visit http://localhost:3000 to preview the interaction.
- Run `npm run lint` before commits to keep TypeScript and accessibility rules in check.
- Use `npm run build` to verify the Vercel-ready production bundle.

## Deployment

The project is optimized for Vercel. Push to a connected repository or run `vercel` from the command line to deploy.
