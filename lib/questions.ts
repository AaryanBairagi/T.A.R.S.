// Hero heading prompts. Each one takes the user's first name.
export const QUESTIONS: ((name: string) => string)[] = [
  (name) => `What are we building today, ${name}?`,
  (name) => `What's on your mind, ${name}?`,
  (name) => `Ready to ship something, ${name}?`,
  (name) => `Where should we start, ${name}?`,
  (name) => `What can I help you build, ${name}?`,
  (name) => `Got a new idea, ${name}?`,
  (name) => `What should we make next, ${name}?`,
  (name) => `What are you working on, ${name}?`,
  (name) => `Let's build something great, ${name}. Where to?`,
  (name) => `What's the plan today, ${name}?`,
];
