# advent-qa-starter

Starter project for the 🔴 **Technical** days of the QA Advent Calendar. You write your tests here; they run against **Workshop OS**, the North Pole's very untested gift system.

## Setup (once)

You need [Node.js](https://nodejs.org) 20 or newer and Git.

```bash
git clone https://github.com/alexcuadranic/advent-qa-starter.git
cd advent-qa-starter
npm install
npx playwright install chromium
```

Check that everything works:

```bash
npx playwright test smoke
```

You should see `1 passed`.

## Every technical day

1. Get the latest files: `git pull`
2. Open `tests/dayNN.spec.ts` and follow the steps in the calendar.
3. Run only that day: `npx playwright test dayNN`
4. Watch the browser while it runs: `npx playwright test dayNN --headed`

## What's inside

| Path | What it is |
|---|---|
| `playwright.config.ts` | Points every test at Workshop OS (`baseURL`) |
| `tests/accounts.ts` | Test accounts for Workshop OS (fake, sandbox only) |
| `tests/smoke.spec.ts` | Checks that your setup works |
| `tests/dayNN.spec.ts` | One skeleton per technical day, with `TODO` comments |

## Stuck?

- `Executable doesn't exist`: run `npx playwright install chromium` again.
- A test fails and you don't know why: run `npx playwright show-trace test-results/**/trace.zip` to replay it step by step.
