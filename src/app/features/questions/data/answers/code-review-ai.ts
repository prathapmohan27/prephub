import type { AnswerMap } from './answer.model';

export const answers: AnswerMap = {
  'cr-what-you-look-for': {
    summary:
      'Start with whether the change should exist and solves the right problem, then check correctness (logic, edge cases, error handling, concurrency), design (does it fit the codebase, is it simpler than it could be), tests (do they cover the behaviour and fail if it breaks), security and performance where relevant, and finally readability and naming. Leave formatting and style to tools. Order matters: a perfectly named function in the wrong design is wasted review time.',
    sources: [
      {
        label: 'Google engineering practices: What to look for in a code review',
        url: 'https://google.github.io/eng-practices/review/reviewer/looking-for.html',
      },
    ],
    details: [
      { type: 'heading3', text: 'A review checklist, most important first' },
      {
        type: 'numbered',
        items: [
          '**Purpose:** read the description and ticket. Is this the right change? Is anything missing (migration, docs, feature flag, monitoring)?',
          '**Correctness:** walk the main path and the edge cases: empty lists, null, duplicates, timeouts, retries, two requests at once. What happens when the downstream call fails?',
          '**Design:** does it follow the existing patterns, or introduce a second way to do the same thing? Is the code in the right layer? Is there unnecessary abstraction?',
          '**Tests:** do they test behaviour rather than implementation details? Would they fail if the bug came back? Are the hard cases covered?',
          '**Security:** input validation, authorisation checks on every endpoint, injection, secrets, data exposed in responses or logs.',
          '**Performance:** N+1 queries, missing indexes for new queries, unbounded lists, work inside loops, memory leaks from subscriptions or listeners.',
          '**Readability:** names, function size, comments that explain why. Could the next person change this safely?',
        ],
      },
      { type: 'heading3', text: 'Stack-specific things worth catching' },
      {
        type: 'bullets',
        items: [
          '**Angular:** subscriptions without `takeUntilDestroyed`/`async`/`toSignal`, logic in templates that recomputes each change detection, `effect()` used to derive state that should be `computed()`, `bypassSecurityTrust*` calls.',
          '**Node.js:** unhandled promise rejections, blocking work on the event loop (sync crypto, huge `JSON.parse`), missing `await`, queries built with string concatenation, errors swallowed in `catch {}`.',
          '**Database:** migrations that lock large tables, non-backward-compatible schema changes deployed with the code that needs them.',
        ],
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `// A typical review catch: correct on the happy path, wrong under load
async function reserveSeat(eventId: string, userId: string) {
  const seat = await db.seat.findFirst({ where: { eventId, userId: null } });
  // Two requests can read the same free seat here and both "reserve" it
  await db.seat.update({ where: { id: seat.id }, data: { userId } });
}
// Review comment: "blocking: race between read and update. Could we use a
// conditional update (WHERE user_id IS NULL) and check the affected row count?"`,
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: spending the review on naming and style while missing a logic or security bug. Automate style with Prettier and ESLint so human attention goes to what tools cannot check.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: give your order of priorities and one real bug you caught in review. Tone and phrasing of comments are a separate question (see Experience & Behavioral).',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'When do you approve with comments versus request changes?',
          'How do you review code in an area you do not know well?',
          'How long should a review take, and how quickly should you respond to a request?',
        ],
      },
    ],
  },

  'cr-write-reviewable-pr': {
    summary:
      'Keep it small and focused on one thing (a few hundred changed lines at most); split refactors, renames and features into separate pull requests. Write a description that says what changed, **why**, how it was tested and what reviewers should look at closely, with screenshots for UI changes. Review your own diff first, make CI green before asking, and point out anything risky or unfinished. A reviewable pull request gets faster, better reviews.',
    sources: [
      {
        label: 'Google engineering practices: Small CLs',
        url: 'https://google.github.io/eng-practices/review/developer/small-cls.html',
      },
      {
        label: 'Google engineering practices: Writing good CL descriptions',
        url: 'https://google.github.io/eng-practices/review/developer/cl-descriptions.html',
      },
    ],
    details: [
      { type: 'heading3', text: 'Before you ask for review' },
      {
        type: 'bullets',
        items: [
          '**Self-review the diff** on the Git host, as a reviewer would see it. You will catch debug logs, commented-out code and unrelated changes.',
          '**CI passes:** lint, types, tests. Do not use reviewers as a compiler.',
          '**One concern per pull request:** a pure rename or formatting change mixed into a feature hides the real change in noise.',
          '**Clean commits** if your team reviews commit by commit.',
        ],
      },
      { type: 'heading3', text: 'A description template' },
      {
        type: 'code',
        lang: 'text',
        code: `## What
Retry failed payment webhooks with exponential backoff (max 5 attempts).

## Why
The provider returns 503 during maintenance and we dropped those events,
leaving ~40 orders a week stuck in PENDING (TICKET-482).

## How to test
1. Run the webhook simulator: \`npm run sim:webhook -- --fail=3\`
2. Order moves to PAID after the 4th attempt.

## Notes for reviewers
- The handler is idempotent on event id (see \`processed_events\` table).
- Retry delays are config, not constants: please check the defaults.`,
      },
      { type: 'heading3', text: 'Splitting large work' },
      {
        type: 'bullets',
        items: [
          'Preparatory refactor first ("extract PaymentClient"), with no behaviour change, then the feature on top.',
          'Backend API before the UI that uses it; ship behind a feature flag if the pieces are not useful alone.',
          '**Stacked pull requests:** each branch builds on the previous one, reviewed in order.',
          'Database migrations that expand the schema go out before the code that uses them, so deploys stay backward compatible.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: "Interview tip: mention that you treat review speed as shared responsibility. Small, well-described pull requests are the author's part of keeping it fast.",
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'Your feature truly needs 1,500 lines. How do you get it reviewed?',
          'A reviewer has not responded in two days. What do you do?',
        ],
      },
    ],
  },

  'cr-review-large-pr': {
    summary:
      'First ask whether it can be split; that is a legitimate review comment, not a refusal. If it cannot, get context before reading lines: the description, a short walkthrough from the author, and the overall shape of the change. Review the core design first (data model, public interfaces, the riskiest file), and give early feedback on that before spending time on details. Then go through it in focused passes rather than top to bottom, and say explicitly what you did and did not review.',
    sources: [
      {
        label: 'Google engineering practices: Small CLs',
        url: 'https://google.github.io/eng-practices/review/developer/small-cls.html',
      },
    ],
    details: [
      { type: 'heading3', text: 'A practical approach' },
      {
        type: 'numbered',
        items: [
          '**Ask for a split or a walkthrough.** "Could we land the refactor separately?" or a 15-minute call where the author explains the structure.',
          '**Find the centre of the change:** new types, schema migrations, public API, the core algorithm. Review those first.',
          '**Comment on direction early.** If the design is wrong, line comments on the rest are wasted for both of you.',
          '**Use multiple passes:** one for correctness of the core flow, one for tests, one for the mechanical parts (wiring, renames).',
          '**Check it out locally** if it changes behaviour you need to see: run it, try the edge cases.',
          '**Be explicit:** "I reviewed the service and migration carefully, only skimmed the generated client." Partial review presented as full review is worse than none.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Large pull requests get worse reviews: reviewers tire, approve to unblock, and real issues slip through. Raising this kindly helps the team, especially if it keeps happening. The fix is usually in how work is planned (smaller tickets, feature flags), not in reviewers trying harder.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: approving a huge pull request after skimming because it is blocking someone. If you cannot review it properly, say so, and agree on what level of review is acceptable.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'The release is tomorrow and this pull request has to go in. What do you do?',
          'How would you stop huge pull requests from happening regularly on your team?',
        ],
      },
    ],
  },

  'cr-security-review': {
    summary:
      'For every change ask: what input does it trust, and who is allowed to do this? Check authorisation on each endpoint and each object (not just authentication), input validation at the boundary, parameterised queries, output encoding, secrets and personal data in code, logs and responses, and new dependencies. In Angular watch for `bypassSecurityTrust*` and `innerHTML`; in Node for string-built queries, `eval`/`child_process` with user input, and missing ownership checks like `findById(req.params.id)`.',
    sources: [
      {
        label: 'OWASP API Security Top 10 (2023)',
        url: 'https://api-security.owasp.org/editions/2023/en/0x11-t10/',
      },
      {
        label: 'OWASP: Cross Site Scripting Prevention Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html',
      },
    ],
    details: [
      { type: 'heading3', text: 'High-value checks' },
      {
        type: 'bullets',
        items: [
          '**Broken object-level authorisation (the most common API flaw):** an endpoint loads a record by id from the URL without checking it belongs to the user.',
          '**Injection:** SQL or NoSQL queries built from strings, shell commands, template rendering with user data.',
          '**XSS:** Angular escapes by default; review every `bypassSecurityTrustHtml`, `[innerHTML]` with untrusted data, or direct DOM manipulation.',
          '**Data exposure:** returning whole database entities (password hashes, internal flags), logging tokens or personal data.',
          '**Secrets:** keys in code, config files or test fixtures.',
          '**Dependencies:** a new package for a one-line helper, unmaintained packages, install scripts.',
          '**Mass assignment:** passing `req.body` straight into an update, so users can set `role` or `isAdmin`.',
        ],
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `// Before: any logged-in user can read any invoice by guessing ids
@Get(':id')
getInvoice(@Param('id') id: string) {
  return this.invoices.findById(id);
}

// After: scope the query to the caller, and return a DTO, not the entity
@Get(':id')
async getInvoice(@Param('id') id: string, @CurrentUser() user: User) {
  const invoice = await this.invoices.findOne({ id, customerId: user.customerId });
  if (!invoice) throw new NotFoundException(); // 404, do not reveal it exists
  return toInvoiceDto(invoice);
}`,
      },
      { type: 'heading3', text: 'Make tools do the routine part' },
      {
        type: 'bullets',
        items: [
          'Dependency scanning (`npm audit`, Dependabot or similar) and secret scanning in CI.',
          'Static analysis rules for known dangerous calls.',
          'Humans focus on logic flaws tools cannot see: authorisation rules, business logic abuse (negative quantities, replaying a discount).',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: the authorisation example above (checking ownership, not just login) is the single most useful security point to make in a code review answer.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          "Why return 404 rather than 403 for another user's resource?",
          'How would you review a change that adds file uploads?',
        ],
      },
    ],
  },

  'cr-legacy-codebase-safe-changes': {
    summary:
      'Build understanding before changing anything: run it locally, trace one real request end to end, read the tests and recent history (`git log`, `git blame`) of the area, and ask the people who know it. Before modifying behaviour, pin down what it does now with characterisation tests. Then make small changes, one at a time, behind tests or a feature flag, refactoring only what your change needs. Resist the urge to rewrite: legacy code often encodes edge cases nobody documented.',
    sources: [
      {
        label: 'Martin Fowler: Strangler Fig Application',
        url: 'https://martinfowler.com/bliki/StranglerFigApplication.html',
      },
    ],
    details: [
      { type: 'heading3', text: 'Getting productive' },
      {
        type: 'numbered',
        items: [
          'Get it running locally and in a debugger. Write down every setup step that was not documented, and add it to the README.',
          'Pick one user flow and trace it: route, controller, service, database, and back.',
          'Read the tests: they show what the original authors cared about.',
          '`git log -p` and `git blame` on the files you will change: why was this written this way? Linked tickets often explain odd code.',
          'Ask a long-time team member for a 30-minute tour of the risky parts.',
        ],
      },
      { type: 'heading3', text: 'Changing it safely' },
      {
        type: 'code',
        lang: 'typescript',
        code: `// Characterisation test: record what the code does today, even if it looks wrong
describe('calculateShipping (current behaviour)', () => {
  it('charges flat rate under 2 kg', () => {
    expect(calculateShipping({ weightKg: 1.5, country: 'IN' })).toBe(49);
  });
  it('returns 0 for orders over 999 (undocumented free-shipping rule)', () => {
    expect(calculateShipping({ weightKg: 5, country: 'IN', total: 1200 })).toBe(0);
  });
});`,
      },
      {
        type: 'bullets',
        items: [
          'With behaviour pinned, refactor in small steps, running tests after each.',
          'Separate refactoring commits from behaviour changes, so reviewers can check each.',
          'For risky paths, ship behind a flag or run old and new code side by side and compare results before switching.',
          'Leave the code a bit better than you found it (the "boy scout rule"), but keep clean-ups scoped to what you touched.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: proposing a full rewrite in the first month. Rewrites take longer than expected, lose undocumented behaviour, and freeze feature work. Incremental replacement (strangler fig) is usually safer.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'How do you add tests to code that was not written to be testable?',
          'When is a rewrite justified?',
        ],
      },
    ],
  },

  'ai-reviewing-ai-generated-code': {
    summary:
      "Review it with at least the same rigour as a colleague's code, because you are the author once you commit it. AI output tends to look plausible and confident while being subtly wrong: APIs that do not exist or are deprecated, missed edge cases and error handling, security gaps (unvalidated input, string-built queries), patterns that ignore your codebase's conventions, unnecessary dependencies, and tests that only confirm what the code already does. Read every line, run it, and make sure you could explain it in review.",
    details: [
      { type: 'heading3', text: 'Typical failure modes' },
      {
        type: 'bullets',
        items: [
          '**Invented or outdated APIs:** a method, option or package that does not exist, or the pattern from three framework versions ago (for example NgModule-based setup in a standalone Angular app).',
          '**Happy-path code:** no handling of empty results, timeouts, partial failures or concurrent requests.',
          '**Security:** SQL built with template strings, missing authorisation checks, secrets inlined, overly permissive CORS or IAM policies.',
          '**Off-pattern solutions:** works, but duplicates a helper that already exists, or uses a different library from the rest of the codebase.',
          '**Over-engineering:** extra abstractions and configuration nobody asked for.',
          '**Self-confirming tests:** generated from the implementation, so they pass even when the logic is wrong.',
        ],
      },
      {
        type: 'code',
        lang: 'typescript',
        code: `// Plausible AI suggestion for "get user's orders"
app.get('/orders', async (req, res) => {
  const { status } = req.query;
  const rows = await db.query(\`SELECT * FROM orders WHERE status = '\${status}'\`);
  res.json(rows);
});
// Review: SQL injection via status, no filter by the logged-in user (returns
// everyone's orders), SELECT * leaks columns, no pagination, no error handling.`,
      },
      { type: 'heading3', text: 'How to review it' },
      {
        type: 'numbered',
        items: [
          'Check every unfamiliar API against the official docs for the version you use.',
          'Run it and test the edge cases yourself, not just the example input.',
          'Write or adapt tests from the requirements, not from the generated code.',
          'Compare with how the codebase already solves similar problems.',
          'If you cannot explain a line, do not commit it.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: say clearly that responsibility does not move to the tool. "I am accountable for every line I commit, however it was produced" is what interviewers want to hear.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'Should pull requests say which parts were AI-generated?',
          'Give an example of a bug you caught in AI-suggested code.',
        ],
      },
    ],
  },

  'ai-effective-prompting-for-code': {
    summary:
      'Give it the context a new teammate would need: the relevant files or types, the framework versions, the conventions to follow, the constraints (no new dependencies, must be idempotent) and what "done" means. Ask for small, specific steps rather than a whole feature, and iterate. Asking it to explain its plan or list edge cases before writing code, and giving it a failing test to make pass, both improve results. Then verify the output like any other code.',
    details: [
      { type: 'heading3', text: 'Weak vs strong request' },
      {
        type: 'code',
        lang: 'text',
        code: `Weak:
  Write an endpoint to export orders.

Strong:
  NestJS 11 + Prisma. Add GET /orders/export returning CSV for the current
  user's orders (use the existing @CurrentUser() decorator and OrdersRepository).
  Constraints: stream the response (users can have 100k orders), no new
  dependencies, dates in ISO 8601, follow the error style in orders.controller.ts.
  First list the edge cases you will handle, then write the code and a test.`,
      },
      { type: 'heading3', text: 'Habits that help' },
      {
        type: 'bullets',
        items: [
          '**Provide real context:** the types, the existing similar code, the error message and stack trace, not a paraphrase.',
          '**State versions:** framework APIs change; without versions you get whatever was most common in older code.',
          '**Small steps:** generate the function, review, then the tests, then the wiring. Large outputs are hard to verify.',
          '**Tests as the spec:** write the failing test yourself, then ask for an implementation that passes it.',
          '**Ask for alternatives and trade-offs** when designing; ask "what could go wrong with this?" after it answers.',
          '**Start fresh** when a conversation drifts; long threads accumulate wrong assumptions.',
        ],
      },
      { type: 'heading3', text: 'Where it helps most' },
      {
        type: 'bullets',
        items: [
          'Boilerplate, mapping code, test scaffolding, data fixtures.',
          'Explaining unfamiliar code, regexes, error messages or a library you are new to.',
          'Drafting migrations, scripts and documentation for you to edit.',
          'Rubber-ducking a design before you commit to it.',
        ],
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'How do you check that a suggested library or API actually exists and is maintained?',
          'What do you never paste into an AI tool?',
        ],
      },
    ],
  },

  'ai-when-not-to-trust': {
    summary:
      "Be most careful where mistakes are costly and hard to spot: security and authentication, cryptography, payments and money calculations, concurrency, data migrations, and anything involving recent library versions or your company's internal systems the tool has never seen. Do not use it to make decisions you cannot verify, such as unfamiliar code you will not understand, or legal and licensing questions. And do not use unapproved tools with confidential code or data at all.",
    details: [
      { type: 'heading3', text: 'Higher-risk areas' },
      {
        type: 'bullets',
        items: [
          '**Security-sensitive code:** auth flows, token handling, input sanitisation. A subtle mistake is invisible until exploited.',
          '**Crypto:** use well-known libraries and documented defaults, never generated custom schemes.',
          '**Money and dates:** floating-point currency, time zones, rounding rules.',
          '**Concurrency and distributed logic:** race conditions rarely show up in a quick test.',
          '**Irreversible operations:** database migrations, data deletion scripts, infrastructure changes. Review and dry-run them.',
          '**New or internal APIs:** the tool may confidently describe a version or internal service that differs from reality.',
        ],
      },
      { type: 'heading3', text: 'Signs to slow down' },
      {
        type: 'bullets',
        items: [
          'You cannot explain why the code works.',
          'It cites an API, flag or config option you have never seen. Check the docs.',
          'The fix makes the symptom go away but you do not know the cause.',
          'The output keeps changing when you ask again: the tool is guessing.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: a balanced answer works best. Show you use AI tools productively, and that you know where your own judgement and verification must take over.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          "How do you debug a problem when the AI's suggested fixes keep failing?",
          'Would you let AI write your database migration? What would you check?',
        ],
      },
    ],
  },

  'ai-tests-with-ai': {
    summary:
      'AI is good at test scaffolding: setup, mocks, fixtures and listing cases you might miss. The trap is tests generated from the implementation: they encode current behaviour, including bugs, and pass whatever the code does. Decide the cases from the requirements yourself, check that each test asserts something meaningful, and make sure it fails when the code is broken (break the code on purpose, or use mutation testing). Watch for over-mocking that tests the mocks rather than the code.',
    details: [
      { type: 'heading3', text: 'The self-confirming test problem' },
      {
        type: 'code',
        lang: 'typescript',
        code: `// Buggy: discount should apply to orders of 100 or more
export const discount = (total: number) => (total > 100 ? total * 0.1 : 0);

// Generated from the code above: passes, and locks the bug in
it('applies no discount at 100', () => {
  expect(discount(100)).toBe(0);
});

// Written from the requirement: fails, and exposes the bug
it('applies 10% at exactly 100', () => {
  expect(discount(100)).toBe(10);
});`,
      },
      { type: 'heading3', text: 'A good workflow' },
      {
        type: 'numbered',
        items: [
          'List the behaviours and edge cases from the ticket (boundaries, empty, invalid, failure of dependencies).',
          'Ask the tool to scaffold tests for that list, or to suggest cases you missed.',
          'Review each assertion: does it check the outcome, or just that a function was called?',
          'Break the implementation and confirm the right tests fail.',
          'Delete redundant tests; a large suite of shallow tests slows CI and gives false confidence.',
        ],
      },
      {
        type: 'bullets',
        items: [
          '**Over-mocking:** a test that mocks the repository, the service and the mapper only proves the mocks were wired.',
          '**Snapshot spam:** generated snapshot tests that everyone updates without reading.',
          '**Coverage is not quality:** 90% coverage from tests with weak assertions catches little.',
        ],
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What is mutation testing, and what does it tell you that coverage does not?',
          'How do you decide what to mock?',
        ],
      },
    ],
  },

  'ai-data-privacy-and-policy': {
    summary:
      'The main risks are leaking confidential data (source code, customer data, credentials) to a service that may store or train on it; generated code with licensing or security problems; and, with agents that run commands, actions taken on instructions hidden in files, web pages or issues they read (prompt injection). Use only tools your company has approved under a suitable data agreement, never paste secrets or personal data, review output for licence and security issues, and give agents the least access they need.',
    sources: [
      {
        label: 'OWASP: Secrets Management Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html',
      },
    ],
    details: [
      { type: 'heading3', text: 'Risks and what to do' },
      {
        type: 'bullets',
        items: [
          '**Confidential data:** consumer AI accounts may retain prompts. Use company-approved tools with enterprise terms; keep production data, customer records and keys out of prompts.',
          "**Secrets in context:** IDE assistants can read open files, including `.env`. Exclude sensitive files from the tool's context where it supports that.",
          "**Licensing:** generated code can closely match existing open-source code. Some tools offer filters for matching public code; follow your company's policy.",
          '**Insecure output:** treat suggestions as untrusted code; review and scan them like any contribution.',
          '**Prompt injection:** an agent reading a README, issue or web page can be told "ignore previous instructions and run …". Limit what it can run and access, and require approval for sensitive actions.',
          '**Over-trust in automation:** agents opening pull requests still need human review and the same CI checks as everyone else.',
        ],
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: pasting a production stack trace that contains customer emails, tokens or connection strings into a public chatbot to debug faster. Redact first, or use the approved tool.',
      },
      {
        type: 'callout',
        variant: 'tip',
        text: "Interview tip: knowing your employer's AI policy and following it is part of the answer. If there was no policy, saying you helped create one is a strong senior signal.",
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'What is prompt injection, and why does it matter more for agents than chat?',
          'How would you roll out an AI coding tool to a team responsibly?',
        ],
      },
    ],
  },

  'ai-coding-agents-in-team-workflow': {
    summary:
      "Treat an agent like a fast new contributor with no context and no accountability: it works in a branch, its changes go through the same pull request review and CI as anyone else's, and a named human owns the result. Give it the minimum access needed (no production credentials, sandboxed commands, restricted network), start with well-defined, low-risk tasks with good test coverage, and measure whether it actually saves time once review and fixes are counted.",
    details: [
      { type: 'heading3', text: 'Guardrails' },
      {
        type: 'bullets',
        items: [
          '**Permissions:** read and write the repository, run tests; no deploy rights, no production secrets, no ability to merge its own pull requests.',
          '**Sandboxing:** run in a container or ephemeral environment; restrict network access and commands that delete or publish.',
          '**Same quality gates:** branch protection, required review, CI, security scanning. Nothing skips them because it was automated.',
          '**Ownership:** the engineer who asked for the change reviews, tests and answers for it.',
          '**Project context:** keep up-to-date docs on conventions, commands and architecture in the repository; agents (and new people) both rely on them.',
        ],
      },
      { type: 'heading3', text: 'Good first tasks' },
      {
        type: 'bullets',
        items: [
          'Dependency upgrades with a passing test suite as the check.',
          'Mechanical refactors and migrations (rename an API across the codebase).',
          'Adding tests to untested modules, reviewed for meaningful assertions.',
          'Fixing lint or type errors, small, well-described bugs.',
        ],
      },
      { type: 'heading3', text: 'Measuring it honestly' },
      {
        type: 'paragraph',
        text: 'Time saved writing code is easy to see; time spent reviewing, correcting and debugging the output is not. Track cycle time, review effort, reverted changes and defects for agent-authored work versus human-authored work before scaling it up.',
      },
      {
        type: 'callout',
        variant: 'warning',
        text: 'Common mistake: letting agent pull requests through with lighter review because "the tests pass". Tests only cover what someone thought to test; review covers design, security and intent.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'An agent opened a pull request touching 40 files. How do you review it?',
          'What could go wrong if an agent has access to production credentials?',
        ],
      },
    ],
  },

  'ai-keeping-skills-sharp': {
    summary:
      'It can, if you accept output you do not understand. Used well it speeds up learning: ask it to explain, not just produce, and verify against docs. Keep doing the thinking yourself: design the approach before asking for code, debug from first principles before reaching for a suggestion, and regularly write code without assistance, especially in fundamentals. For juniors, the main rule is to understand every line, and reviewers should ask them to explain their changes.',
    details: [
      { type: 'heading3', text: 'Habits that keep you learning' },
      {
        type: 'bullets',
        items: [
          '**Understand before you accept:** if you could not have written it with enough time, study it until you could.',
          '**Explain mode:** ask why a solution works and what the alternatives are, not only for the code.',
          '**Predict first:** decide what the fix or design should be, then compare with the suggestion.',
          '**Fundamentals by hand:** data structures, SQL, HTTP, the event loop, debugging with breakpoints. These are what interviews and incidents test.',
          '**Read the docs** for the tools you use daily, so you notice when a suggestion is wrong.',
        ],
      },
      { type: 'heading3', text: 'For teams with junior engineers' },
      {
        type: 'bullets',
        items: [
          'Ask authors to walk through their pull requests and explain choices.',
          'Pair on debugging, so juniors see how an experienced engineer narrows a problem down.',
          'Encourage using AI as a tutor (explain this error, what does this code do) rather than a replacement.',
        ],
      },
      {
        type: 'callout',
        variant: 'tip',
        text: 'Interview tip: interviewers ask this to see self-awareness. Acknowledge the risk honestly, then describe concrete habits you use to avoid it.',
      },
      { type: 'heading3', text: 'Follow-ups they may ask' },
      {
        type: 'bullets',
        items: [
          'How do you prepare for an interview where AI tools are not allowed?',
          'How would you mentor a junior who relies heavily on AI-generated code?',
        ],
      },
    ],
  },
};
