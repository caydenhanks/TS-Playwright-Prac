// Syntax token helpers
export const kw = c => ({ t: 'kw', c })
export const fn = c => ({ t: 'fn', c })
export const st = c => ({ t: 'st', c })
export const ty = c => ({ t: 'ty', c })
export const cm = c => ({ t: 'cm', c })
export const op = c => ({ t: 'op', c })
export const nu = c => ({ t: 'nu', c })

// ─── DAY 1 DATA ────────────────────────────────────────────────────────────
const day1 = {
  id: 1, phase: 'ts', title: 'Hello, TypeScript', totalTime: '3h 30m',
  subtitle: 'Start with console.log("Hello World"). Add variables, types, const vs let, and template literals. Every concept here is used every single day after.',
  chips: ['⏱ ~3.5 hrs', '🔧 Setup day', '📦 Node.js + TypeScript', '🎯 First .ts file'],
  thread: [
    {
      label: 'Step 1 — The first line',
      heading: 'console.log("Hello World")',
      body: 'Create hello.ts and write the most famous line in programming. Run it with npx ts-node hello.ts. This is your starting point.',
      why: 'WHY: Every program runs top to bottom. console.log is your first instruction. One line means you understand execution.',
      code: [
        [cm('// hello.ts — your very first TypeScript file')],
        [kw('const'), ' message', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"Hello World"'), ';'],
        [fn('console'), '.', fn('log'), '(message);'],
        [cm('// Run: npx ts-node hello.ts → Hello World')],
      ],
    },
    {
      label: 'Step 2 — Variables',
      heading: 'Stop hardcoding — use a variable',
      body: 'Store the message in a variable. Change it in one place and everything updates automatically.',
      why: 'WHY: In Playwright tests you store URLs, usernames, expected text in variables. Change once, applies everywhere.',
      code: [
        [kw('let'), ' message', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"Hello World"'), ';'],
        [fn('console'), '.', fn('log'), '(message); ', cm('// Hello World')],
        ['message ', op('='), ' ', st('"Hello QA Wolfe"'), ';'],
        [fn('console'), '.', fn('log'), '(message); ', cm('// Hello QA Wolfe')],
      ],
    },
    {
      label: 'Step 3 — Types',
      heading: 'Tell TypeScript what KIND of value this is',
      body: 'TypeScript lets you declare the TYPE of a variable. Assigning the wrong type causes a compile-time error before you run.',
      why: 'WHY: TypeScript catches type bugs before tests run. Playwright uses types everywhere — Page, Locator, string, boolean.',
      code: [
        [kw('let'), ' message', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"Hello World"'), ';'],
        [kw('let'), ' dayNum', op(':'), ' ', ty('number'), ' ', op('='), ' ', nu('1'), ';'],
        [kw('let'), ' isReady', op(':'), ' ', ty('boolean'), ' ', op('='), ' ', kw('true'), ';'],
        [cm('// message = 42;  ← ERROR: number not assignable to string')],
      ],
    },
    {
      label: 'Step 4 — const vs let',
      heading: 'const by default, let only when the value changes',
      body: 'const means set once and never changed. let can be updated. Use const by default — it makes your code safer.',
      why: 'WHY: In Playwright you use const for page objects, URLs, test data. They never change mid-test.',
      code: [
        [kw('const'), ' appUrl', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"https://lido.app"'), '; ', cm('// never changes')],
        [kw('let'), ' currentPage', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"login"'), '; ', cm('// will change')],
        ['currentPage ', op('='), ' ', st('"dashboard"'), '; ', cm('// fine')],
        [cm("// appUrl = 'x';  ← ERROR: cannot reassign const")],
      ],
    },
    {
      label: 'Step 5 — Template literals',
      heading: 'Build dynamic strings with backticks',
      body: 'Backtick strings embed variables with ${}. Much cleaner than + concatenation.',
      why: 'WHY: Playwright uses template literals constantly — test names, URLs, log messages.',
      code: [
        [kw('const'), ' name', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"QA Wolfe"'), ';'],
        [kw('const'), ' day', op(':'), ' ', ty('number'), ' ', op('='), ' ', nu('1'), ';'],
        [fn('console'), '.', fn('log'), '(`Welcome to ${name}, day ${day}`);'],
        [cm('// Output: Welcome to QA Wolfe, day 1')],
      ],
    },
  ],
  tasks: [
    { title: 'Install Node.js v18+', desc: 'nodejs.org → download LTS → install. Verify: node --version', time: '15 min', type: 'read' },
    { title: 'Install TypeScript globally', desc: 'npm install -g typescript ts-node — then verify: tsc --version', time: '10 min', type: 'build' },
    { title: 'Create your project folder', desc: 'mkdir qa-wolfe-ts && cd qa-wolfe-ts && tsc --init', time: '10 min', type: 'build' },
    { title: 'Write and run hello.ts', desc: 'Type console.log("Hello World"), run: npx ts-node hello.ts', time: '15 min', type: 'build' },
    { title: 'Work through Steps 1–5 above', desc: 'Type every example yourself. Never copy-paste. Run each and change values.', time: '50 min', type: 'build' },
    { title: 'Break the type checker on purpose', desc: 'Assign a number to a string variable. Read the error — TS errors are your friend.', time: '15 min', type: 'build' },
    { title: 'Build Day 1 project: typed test data', desc: 'Declare 5 typed consts: URL, email, password, isActive, accountTier. Log all.', time: '20 min', type: 'build' },
    { title: 'Complete code challenges below', desc: 'All 3 without looking at solutions first.', time: '40 min', type: 'build' },
    { title: 'Daily quiz', desc: 'No notes. Test what you retained.', time: '10 min', type: 'read' },
  ],
  challenges: [
    {
      title: 'Challenge 1 — Greeting generator', diff: 'easy',
      prompt: 'Create 3 typed variables: firstName (string), birthYear (number), isStudent (boolean). Calculate age from current year. Log: "Hello Jane, you are 28 and isStudent=true"',
      hint: 'new Date().getFullYear() - birthYear gives age. Use a template literal for output.',
      code: [
        [kw('const'), ' firstName', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"Jane"'), ';'],
        [cm('// add birthYear, isStudent, age, then the log')],
      ],
      solution: [
        [kw('const'), ' firstName', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"Jane"'), ';'],
        [kw('const'), ' birthYear', op(':'), ' ', ty('number'), ' ', op('='), ' ', nu('1996'), ';'],
        [kw('const'), ' isStudent', op(':'), ' ', ty('boolean'), ' ', op('='), ' ', kw('true'), ';'],
        [kw('const'), ' age', op(':'), ' ', ty('number'), ' ', op('='), ' ', kw('new'), ' ', fn('Date'), '().', fn('getFullYear'), '() - birthYear;'],
        [fn('console'), '.', fn('log'), '(`Hello ${firstName}, you are ${age} and isStudent=${isStudent}`);'],
      ],
    },
    {
      title: 'Challenge 2 — Typed test data', diff: 'easy',
      prompt: 'Declare 5 typed const variables: loginUrl (string), testEmail (string), testPassword (string), isActive (boolean), accountTier (number). Log them all with labels.',
      hint: 'All 5 with explicit : Type annotations. Use const since test data never changes.',
      code: [
        [cm('// Declare all 5 typed const variables here')],
      ],
      solution: [
        [kw('const'), ' loginUrl', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"https://lido.app/login"'), ';'],
        [kw('const'), ' testEmail', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"qa@test.com"'), ';'],
        [kw('const'), ' isActive', op(':'), ' ', ty('boolean'), ' ', op('='), ' ', kw('true'), ';'],
        [kw('const'), ' accountTier', op(':'), ' ', ty('number'), ' ', op('='), ' ', nu('1'), ';'],
        [fn('console'), '.', fn('log'), '(`${testEmail} | active=${isActive} | tier=${accountTier}`);'],
      ],
    },
    {
      title: 'Challenge 3 — Fix 3 type errors', diff: 'medium',
      prompt: 'The code below has 3 type errors. Find each one, explain what is wrong, and fix them all.',
      hint: 'Look at each declared type vs the assigned value. A string type cannot hold a number.',
      code: [
        [kw('let'), ' testName', op(':'), ' ', ty('string'), ' ', op('='), ' ', nu('42'), '; ', cm('// ← error')],
        [kw('const'), ' passCount', op(':'), ' ', ty('number'), ' ', op('='), ' ', st('"seventeen"'), '; ', cm('// ← error')],
        [kw('let'), ' isPassing', op(':'), ' ', ty('boolean'), ' ', op('='), ' ', st('"yes"'), '; ', cm('// ← error')],
      ],
      solution: [
        [kw('let'), ' testName', op(':'), ' ', ty('string'), ' ', op('='), ' ', st('"Login Test"'), '; ', cm('// fixed')],
        [kw('const'), ' passCount', op(':'), ' ', ty('number'), ' ', op('='), ' ', nu('17'), '; ', cm('// fixed')],
        [kw('let'), ' isPassing', op(':'), ' ', ty('boolean'), ' ', op('='), ' ', kw('true'), '; ', cm('// fixed')],
      ],
    },
  ],
  quiz: [
    { q: 'What does TypeScript add on top of JavaScript?', opts: ['A new rendering engine', 'Static type checking at compile time', 'Built-in database access', 'Faster runtime speed'], correct: 1, explanation: 'TypeScript adds static type checking — it catches type errors before your code runs. The runtime is still plain JavaScript.' },
    { q: 'Which keyword should you use by default?', opts: ['var', 'let', 'const', 'type'], correct: 2, explanation: 'Use const by default. It prevents accidental reassignment. Only use let when you know the value will change.' },
    { q: 'What happens if you assign a number to a string variable?', opts: ['Silently converts', 'Crashes at runtime', 'TypeScript compile-time error', 'Works fine'], correct: 2, explanation: 'TypeScript catches this at compile time — before the code ever runs.' },
    { q: 'Output of: console.log(`Day ${1 + 1}`)?', opts: ['Day ${1 + 1}', 'Day 1 + 1', 'Day 2', 'Error'], correct: 2, explanation: 'Template literals evaluate expressions inside ${}. So 1 + 1 becomes 2, output is "Day 2".' },
    { q: 'Which is valid TypeScript syntax?', opts: ["let x = string 'hello'", 'let x: string = "hello"', "let x(string) = 'hello'", 'let string x = "hello"'], correct: 1, explanation: 'Syntax: variableName: Type = value. The colon comes after the variable name, then the type.' },
  ],
}

// ─── DAY 2 DATA ────────────────────────────────────────────────────────────
const day2 = {
  id: 2, phase: 'ts', title: 'Functions', totalTime: '3h 45m',
  subtitle: 'Yesterday you stored values. Today you package behavior into typed functions. By end of day your Day 1 greeting is a reusable function — the exact pattern Playwright uses for every page action.',
  chips: ['⏱ ~3.75 hrs', '🔧 Build on Day 1', '🎯 Typed functions', '📦 Arrow functions'],
  thread: [
    {
      label: 'Building on Day 1',
      heading: 'Wrap your greeting in a function',
      body: 'Yesterday you wrote console.log directly. If you need it in 5 places, you repeat it 5 times. Functions let you write it once and call it anywhere.',
      why: 'WHY: Every Playwright action is a function — page.click(), page.fill(). You will write functions that wrap those.',
      code: [
        [cm('// Day 1: direct — repeated everywhere')],
        [fn('console'), '.', fn('log'), '(`Hello ${name}`);'],
        [''],
        [cm('// Day 2: function — write once, call anywhere')],
        [kw('function'), ' ', fn('greet'), '(name', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('void'), ' {'],
        ['  ', fn('console'), '.', fn('log'), '(`Hello ${name}`);'],
        ['}'],
        [fn('greet'), '(', st('"QA Wolfe"'), ');   ', cm('// Hello QA Wolfe')],
        [fn('greet'), '(', st('"Playwright"'), '); ', cm('// Hello Playwright')],
      ],
    },
    {
      label: 'Step 2 — Return types',
      heading: 'Functions that give you a value back',
      body: 'void means the function returns nothing. Declare a return type and TypeScript enforces you return the right thing.',
      why: 'WHY: getErrorMessage() returns string. isLoggedIn() returns boolean. TypeScript ensures you get back what you expect.',
      code: [
        [kw('function'), ' ', fn('buildGreeting'), '(name', op(':'), ' ', ty('string'), ', day', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('string'), ' {'],
        ['  ', kw('return'), ' `Hello ${name}! Day ${day}.`;'],
        ['}'],
        [''],
        [kw('const'), ' msg ', op('='), ' ', fn('buildGreeting'), '(', st('"QA Wolfe"'), ', ', nu('2'), ');'],
        [fn('console'), '.', fn('log'), '(msg); ', cm('// Hello QA Wolfe! Day 2.')],
      ],
    },
    {
      label: 'Step 3 — Optional parameters',
      heading: 'Not every argument is required',
      body: 'Add ? after a parameter name to make it optional. You can also set a default value with =.',
      why: 'WHY: page.click(selector, options?) uses optional parameters. Your POM methods will use the same pattern.',
      code: [
        [kw('function'), ' ', fn('greet'), '(name', op(':'), ' ', ty('string'), ', role?', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('string'), ' {'],
        ['  ', kw('return'), " role ? `Hello ${name}, ${role}!` : `Hello ${name}!`;"],
        ['}'],
        [''],
        [fn('console'), '.', fn('log'), '(', fn('greet'), '(', st('"Alex"'), '));              ', cm('// Hello Alex!')],
        [fn('console'), '.', fn('log'), '(', fn('greet'), '(', st('"Alex"'), ', ', st('"QA Engineer"'), ')); ', cm('// Hello Alex, QA Engineer!')],
      ],
    },
    {
      label: 'Step 4 — Arrow functions',
      heading: 'Shorter syntax using =>',
      body: 'Arrow functions replace the function keyword with =>. Single-expression bodies skip braces and return automatically.',
      why: "WHY: test('name', async ({ page }) => { ... }) is an arrow function. Every Playwright test uses this.",
      code: [
        [cm('// Regular function')],
        [kw('function'), ' ', fn('double'), '(n', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('number'), ' { ', kw('return'), ' n * ', nu('2'), '; }'],
        [''],
        [cm('// Arrow function — identical behavior')],
        [kw('const'), ' double ', op('='), ' (n', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('number'), ' ', op('=>'), ' n * ', nu('2'), ';'],
        [''],
        [cm("// Playwright: test('login', async ({ page }) => { ... });")],
      ],
    },
    {
      label: 'Step 5 — QA utility functions',
      heading: 'Build the helpers you will use in Lido tests',
      body: 'generateFileName() and formatResult() go in testData.ts. Every Lido test imports and uses them.',
      why: 'WHY: Tests use unique generated names so they never interfere. formatResult() makes logs readable.',
      code: [
        [kw('function'), ' ', fn('generateFileName'), '()', op(':'), ' ', ty('string'), ' {'],
        ['  ', kw('return'), ' `Test_File_${', fn('Date'), '.', fn('now'), '()}`;'],
        ['}'],
        [''],
        [kw('function'), ' ', fn('formatResult'), '(name', op(':'), ' ', ty('string'), ', passed', op(':'), ' ', ty('boolean'), ')', op(':'), ' ', ty('string'), ' {'],
        ["  ", kw('return'), " `${passed ? '✓ PASS' : '✗ FAIL'}: ${name}`;"],
        ['}'],
        [fn('console'), '.', fn('log'), '(', fn('generateFileName'), '()); ', cm('// Test_File_1704067200')],
        [fn('console'), '.', fn('log'), '(', fn('formatResult'), '(', st('"Login"'), ', ', kw('true'), ')); ', cm('// ✓ PASS: Login')],
      ],
    },
  ],
  tasks: [
    { title: 'Review your Day 1 code', desc: 'Open hello.ts. You are about to refactor it using functions.', time: '10 min', type: 'read' },
    { title: 'Write your first function', desc: 'Wrap the Day 1 console.log in a greet() function. Call it 3 times.', time: '20 min', type: 'build' },
    { title: 'Add a return type', desc: 'Change greet() to return a string. Store the result in a const.', time: '20 min', type: 'build' },
    { title: 'Add optional parameters', desc: 'Add role?: string parameter. Test both with and without it.', time: '15 min', type: 'build' },
    { title: 'Convert to arrow function', desc: 'Rewrite greet() as an arrow function. Same output, shorter code.', time: '15 min', type: 'build' },
    { title: 'Build generateFileName() and formatResult()', desc: 'Follow Step 5. Write both utilities in utils.ts.', time: '25 min', type: 'build' },
    { title: 'Read: Functions — TS Handbook', desc: 'typescriptlang.org/docs/handbook/2/functions.html', time: '20 min', type: 'read' },
    { title: 'Code challenges', desc: 'All 3 — in order, no peeking first.', time: '40 min', type: 'build' },
    { title: 'Daily quiz', desc: 'No notes.', time: '10 min', type: 'read' },
  ],
  challenges: [
    {
      title: 'Challenge 1 — Sum and describe', diff: 'easy',
      prompt: "Write describeTotal(a: number, b: number): string that returns '4 + 7 = 11' for inputs 4 and 7.",
      hint: 'Return a template literal: `${a} + ${b} = ${a + b}`',
      code: [
        [kw('function'), ' ', fn('describeTotal'), '(a', op(':'), ' ', ty('number'), ', b', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('string'), ' {'],
        ['  ', cm('// your code here')],
        ['}'],
      ],
      solution: [
        [kw('function'), ' ', fn('describeTotal'), '(a', op(':'), ' ', ty('number'), ', b', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('string'), ' {'],
        ['  ', kw('return'), ' `${a} + ${b} = ${a + b}`;'],
        ['}'],
        [fn('console'), '.', fn('log'), '(', fn('describeTotal'), '(', nu('4'), ', ', nu('7'), ')); ', cm('// 4 + 7 = 11')],
      ],
    },
    {
      title: 'Challenge 2 — Test result formatter', diff: 'medium',
      prompt: "Write formatTestResult(name: string, passed: boolean, duration?: number): string. Returns '✓ PASS: Login (1234ms)' or '✗ FAIL: Login' without duration.",
      hint: 'Use a ternary for the icon. Check duration !== undefined before appending ms.',
      code: [
        [kw('function'), ' ', fn('formatTestResult'), '('],
        ['  name', op(':'), ' ', ty('string'), ', passed', op(':'), ' ', ty('boolean'), ', duration?', op(':'), ' ', ty('number')],
        [')', op(':'), ' ', ty('string'), ' {'],
        ['  ', cm('// your code here')],
        ['}'],
      ],
      solution: [
        [kw('function'), ' ', fn('formatTestResult'), '(name', op(':'), ' ', ty('string'), ', passed', op(':'), ' ', ty('boolean'), ', duration?', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('string'), ' {'],
        ['  ', kw('const'), ' icon ', op('='), ' passed ? ', st('"✓ PASS"'), ' : ', st('"✗ FAIL"'), ';'],
        ['  ', kw('const'), ' base ', op('='), ' `${icon}: ${name}`;'],
        ['  ', kw('return'), ' duration !== ', kw('undefined'), ' ? `${base} (${duration}ms)` : base;'],
        ['}'],
      ],
    },
    {
      title: 'Challenge 3 — Arrow function refactor', diff: 'medium',
      prompt: 'Rewrite 3 regular functions as typed arrow functions: double(n)→n*2, shout(s)→s.toUpperCase()+"!", isEven(n)→n%2===0.',
      hint: 'const fn = (param: Type): ReturnType => expression — single expressions skip braces.',
      code: [
        [kw('function'), ' ', fn('double'), '(n', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('number'), ' { ', kw('return'), ' n * ', nu('2'), '; }'],
        [kw('function'), ' ', fn('shout'), '(s', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('string'), ' { ', kw('return'), ' s.', fn('toUpperCase'), '() + ', st('"!"'), '; }'],
        [kw('function'), ' ', fn('isEven'), '(n', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('boolean'), ' { ', kw('return'), ' n % ', nu('2'), ' === ', nu('0'), '; }'],
      ],
      solution: [
        [kw('const'), ' double ', op('='), ' (n', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('number'), ' ', op('=>'), ' n * ', nu('2'), ';'],
        [kw('const'), ' shout ', op('='), ' (s', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('string'), ' ', op('=>'), ' s.', fn('toUpperCase'), '() + ', st('"!"'), ';'],
        [kw('const'), ' isEven ', op('='), ' (n', op(':'), ' ', ty('number'), ')', op(':'), ' ', ty('boolean'), ' ', op('=>'), ' n % ', nu('2'), ' === ', nu('0'), ';'],
      ],
    },
  ],
  quiz: [
    { q: 'What does return type void mean?', opts: ['Returns empty string', 'Returns nothing — just performs a side effect', 'Can return any type', 'Is asynchronous'], correct: 1, explanation: 'void means the function does something (like log) but gives back no value.' },
    { q: 'Correct arrow function returning number from string?', opts: ['const fn = (s: string) -> number => ...', 'const fn: (s: string) = number => ...', 'const fn = (s: string): number => ...', 'const fn = string(s) => number ...'], correct: 2, explanation: 'Pattern: const name = (param: Type): ReturnType => body. Return type goes between ) and =>.' },
    { q: 'How do you make a parameter optional?', opts: ['param!: string', 'param?: string', 'optional param: string', 'param = optional'], correct: 1, explanation: 'The ? after the name makes it optional. Its type becomes string | undefined inside the function.' },
    { q: 'Difference between parameter and argument?', opts: ['Same thing', 'Parameter is in the definition, argument is the value passed when calling', 'Argument is in the definition', 'Parameters are typed, arguments are not'], correct: 1, explanation: "greet(name: string) — name is a parameter. greet('Alex') — 'Alex' is the argument." },
    { q: 'Function declares return string but returns a number?', opts: ['JS auto-converts', 'Works fine', 'TypeScript compile-time error', 'Runtime crash'], correct: 2, explanation: 'TypeScript catches return type mismatches before the code runs.' },
  ],
}

// ─── DAYS 3–13: one code block each, generated cleanly ────────────────────
function makeSimpleDay(id, phase, title, time, sub, why, codeLines) {
  return {
    id, phase, title, totalTime: time,
    subtitle: sub,
    chips: [`⏱ ${time}`, '🔧 Build on previous day', '🎯 ' + title, '📦 Push to GitHub'],
    thread: [{
      label: 'Core concept',
      heading: title,
      body: sub,
      why: 'WHY: ' + why,
      code: codeLines,
    }],
    tasks: [
      { title: 'Read and understand the subtitle', desc: "What is today teaching? How does it build on yesterday?", time: '10 min', type: 'read' },
      { title: 'Type every code example yourself', desc: 'Never copy-paste. Run it, change values, observe what happens.', time: '60 min', type: 'build' },
      { title: 'Apply concept to your page objects', desc: "Refactor or extend your LoginPage, FilesPage, or SheetPage using today's concept.", time: '45 min', type: 'build' },
      { title: `Build daily project and push to GitHub`, desc: "One working file showing today's concept. Commit message: feat: day " + id, time: '40 min', type: 'build' },
      { title: 'Daily quiz — 5 questions, no notes', desc: 'Test what you retained.', time: '10 min', type: 'read' },
    ],
    challenges: [
      { title: "Challenge 1 — Core practice", diff: 'easy', prompt: "Apply today's main concept from memory. Write a complete working example without referring to the lesson.", hint: 'Start with the simplest version. Get it running, then add complexity.', code: [[cm('// Write your solution here')]], solution: [[cm("// Your working code demonstrates today's concept")]] },
      { title: "Challenge 2 — Extend from yesterday", diff: 'medium', prompt: "Take yesterday's code and refactor or extend it using today's concept. The result should be cleaner or more capable.", hint: "Look for places where today's concept simplifies what you wrote before.", code: [[cm("// Open yesterday's code and improve it")]], solution: [[cm('// Refactored code showing clear improvement')]] },
      { title: "Challenge 3 — Lido preview", diff: 'hard', prompt: "Write an example showing how today's concept appears in your Lido test suite — in FilesPage, SheetPage, or a fixture.", hint: 'Think: creating files, sorting, sheet tabs, deleting, drag and drop.', code: [[cm("// How does today's concept appear in Day 14?")]], solution: [[cm("// Every day's concept connects directly to Day 14")]] },
    ],
    quiz: [
      { q: "What is the core concept introduced today?", opts: [title, 'async/await', 'Classes and POM', 'import/export'], correct: 0, explanation: 'Each day introduces one concept that builds directly on the previous.' },
      { q: "How does today's concept connect to Playwright?", opts: ["It does not connect", "Identical to a Playwright built-in", "Playwright uses this in page objects and tests", "Playwright replaces it"], correct: 2, explanation: 'Every concept in Days 1–7 is directly used when writing Playwright page objects.' },
      { q: "What should you push to GitHub today?", opts: ['Nothing', 'Only passing tests', "Today's working code demonstrating the concept", 'A complete test suite'], correct: 2, explanation: 'Push every day. Consistent commits demonstrate discipline to QA Wolfe reviewers.' },
      { q: "How does today's code connect to tomorrow?", opts: ['Unrelated', 'Tomorrow reviews today', "Today's code is extended or refactored tomorrow", 'Fresh start'], correct: 2, explanation: 'Each day builds directly on the last. The progressive evolution is the entire point.' },
      { q: 'Recommended daily study time?', opts: ['30 minutes', '1 hour', '3–5 hours focused', '8+ hours straight'], correct: 2, explanation: '3–5 hours of focused work per day with breaks. Pomodoro: 50 min on, 10 min off.' },
    ],
  }
}

const day3 = makeSimpleDay(3, 'ts', 'Objects & Interfaces', '4h',
  'Group related data into objects and define their shape with interfaces. By end of day your login function accepts a Credentials interface — the foundation of your Lido test data models.',
  'Every object in your Lido test suite is typed with an interface — Credentials, LidoFile, TestCase.',
  [
    [kw('interface'), ' ', ty('Credentials'), ' { email', op(':'), ' ', ty('string'), '; password', op(':'), ' ', ty('string'), '; }'],
    [kw('interface'), ' ', ty('LidoFile'), ' { name', op(':'), ' ', ty('string'), '; createdAt', op(':'), ' ', ty('string'), '; description?', op(':'), ' ', ty('string'), '; }'],
    [kw('const'), ' creds', op(':'), ' ', ty('Credentials'), ' ', op('='), ' { email', op(':'), ' ', st('"qa@test.com"'), ', password', op(':'), ' ', st('"pass"'), ' };'],
    [cm('// Missing required field? TypeScript errors immediately')],
  ]
)

const day4 = makeSimpleDay(4, 'ts', 'Classes & The POM Pattern', '4h 30m',
  'Add behavior to your interfaces using classes. By end of day you have a LoginPage class with typed methods — identical to what you build in Playwright on Day 10.',
  'This IS the Page Object Model. When you add Playwright on Day 8, swap console.logs for await this.page.click() — same class structure.',
  [
    [kw('class'), ' ', ty('FilesPage'), ' {'],
    ['  ', fn('constructor'), '(', kw('private'), ' baseUrl', op(':'), ' ', ty('string'), ') {}'],
    ['  ', kw('async'), ' ', fn('createFile'), '(name', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('string'), ' { ', kw('return'), ' `Created: ${name}`; }'],
    ['  ', fn('fileExists'), '(name', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('boolean'), ' { ', kw('return'), ' ', kw('false'), '; }'],
    ['}'],
  ]
)

const day5 = makeSimpleDay(5, 'ts', 'Arrays, Loops & Data', '3h 45m',
  'Upgrade FilesPage with a real LidoFile[] array — createFile with duplicate checking, deleteFile with filter, and sortByName. Real apps manage lists.',
  'filter, find, map are used in every Playwright assertion that checks lists — file counts, sorted orders, matching names.',
  [
    [kw('const'), ' files', op(':'), ' ', ty('LidoFile'), '[] ', op('='), ' [{ name', op(':'), ' ', st('"Zebra"'), ' }, { name', op(':'), ' ', st('"Apple"'), ' }];'],
    [kw('const'), ' names ', op('='), ' files.', fn('map'), '(f ', op('=>'), ' f.name);   ', cm('// ["Zebra","Apple"]')],
    [kw('const'), ' found ', op('='), ' files.', fn('find'), '(f ', op('=>'), ' f.name ', op('==='), ' ', st('"Apple"'), ');'],
    [kw('const'), ' sorted ', op('='), ' [...files].', fn('sort'), '((a,b) ', op('=>'), ' a.name.', fn('localeCompare'), '(b.name));'],
  ]
)

const day6 = makeSimpleDay(6, 'ts', 'Async / Await & Promises', '4h',
  'Everything in Playwright is async. Learn async/await by simulating browser delays. Upgrade all FilesPage methods to return Promise<T> — structurally identical to Playwright.',
  'When you add Playwright on Day 8, replace await delay(100) with await this.page.click(). Method signatures are identical.',
  [
    [kw('async'), ' ', kw('function'), ' ', fn('createFile'), '(name', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('Promise'), '<', ty('boolean'), '> {'],
    ['  ', kw('if'), ' (!name.', fn('trim'), '()) ', kw('throw'), ' ', kw('new'), ' ', ty('Error'), '(', st('"Name required"'), ');'],
    ['  ', kw('await'), ' ', fn('delay'), '(', nu('100'), '); ', cm('// simulates browser round-trip')],
    ['  ', kw('return'), ' ', kw('true'), ';'],
    ['}'],
  ]
)

const day7 = makeSimpleDay(7, 'ts', 'Modules & Final TS Build', '4h',
  'Split code into modules: types.ts, testData.ts, pages/LoginPage.ts, pages/FilesPage.ts, pages/SheetPage.ts, pages/index.ts barrel. This IS the Playwright project structure.',
  "This exact structure is what QA Wolfe reviewers expect to see. Push it to GitHub today.",
  [
    [cm('// types.ts')],
    [kw('export'), ' ', kw('interface'), ' ', ty('LidoFile'), ' { name', op(':'), ' ', ty('string'), '; createdAt', op(':'), ' ', ty('string'), '; }'],
    [''],
    [cm('// pages/index.ts — barrel re-export')],
    [kw('export'), ' { ', ty('LoginPage'), ' } ', kw('from'), ' ', st('"./LoginPage"'), ';'],
    [kw('export'), ' { ', ty('FilesPage'), ' } ', kw('from'), ' ', st('"./FilesPage"'), ';'],
    [''],
    [kw('import'), ' { ', ty('FilesPage'), ' } ', kw('from'), ' ', st('"./pages"'), '; ', cm('// clean single import')],
  ]
)

const day8 = makeSimpleDay(8, 'pw', 'Playwright Setup & First Tests', '4h',
  'Install Playwright into your Day 7 project. Replace console.log calls with real await this.page.fill() calls. Write your first test that opens lido.app in a real browser.',
  'This is the payoff of 7 days of TypeScript. Your class knowledge becomes real browser automation.',
  [
    [kw('import'), ' { test, expect } ', kw('from'), ' ', st('"@playwright/test"'), ';'],
    [''],
    [fn('test'), '(', st('"lido loads"'), ', ', kw('async'), ' ({ page }) ', op('=>'), ' {'],
    ['  ', kw('await'), ' page.', fn('goto'), '(', st('"https://lido.app"'), ');'],
    ['  ', kw('await'), ' ', fn('expect'), '(page).', fn('toHaveTitle'), '(/Lido/);'],
    ['  ', kw('await'), ' ', fn('expect'), '(page.', fn('getByLabel'), '(', st('"Email"'), ')).', fn('toBeVisible'), '();'],
    ['});'],
  ]
)

const day9 = makeSimpleDay(9, 'pw', 'Assertions & Locator Mastery', '3h 45m',
  'Day 8 checked visibility. Today you assert text content, element state, counts, and order. Add assertion helpers to FilesPage that return locators for clean test code.',
  'Weak assertions give false confidence. Strong assertions actually catch real bugs.',
  [
    [cm('// Assert text, count, state — not just visibility')],
    [kw('await'), ' ', fn('expect'), '(errorMsg).', fn('toHaveText'), '(', st('"Invalid email or password"'), ');'],
    [kw('await'), ' ', fn('expect'), '(submitBtn).', fn('toBeDisabled'), '();'],
    [kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileCount'), '()).', fn('toHaveCount'), '(', nu('3'), ');'],
    [kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileByName'), '(', st('"Budget"'), ')).', fn('not'), '.', fn('toBeVisible'), '();'],
    [cm('// .not. negates any assertion')],
  ]
)

const day10 = makeSimpleDay(10, 'pw', 'Page Object Model — Full Build', '5h',
  'Build the complete POM for Lido. Every method your Day 14 tests need. Run a sanity test per method before moving on. This is the foundation everything is built on.',
  "When a locator changes in the app, you update ONE place in the POM — not 20 test files.",
  [
    [kw('export'), ' ', kw('class'), ' ', ty('FilesPage'), ' {'],
    ['  ', fn('constructor'), '(', kw('private'), ' page', op(':'), ' ', ty('Page'), ') {}'],
    ['  ', kw('async'), ' ', fn('createFile'), '(name', op(':'), ' ', ty('string'), ')', op(':'), ' ', ty('Promise'), '<', ty('void'), '> {'],
    ['    ', kw('await'), ' ', kw('this'), '.page.', fn('getByRole'), '(', st('"button"'), ', { name: ', st('"New File"'), ' }).', fn('click'), '();'],
    ['    ', kw('await'), ' ', kw('this'), '.page.', fn('getByLabel'), '(', st('"File name"'), ').', fn('fill'), '(name);'],
    ['    ', kw('await'), ' ', kw('this'), '.page.', fn('getByRole'), '(', st('"button"'), ', { name: ', st('"Create"'), ' }).', fn('click'), '();'],
    ['  }'],
    ['  ', fn('fileByName'), '(n', op(':'), ' ', ty('string'), ') { ', kw('return'), ' ', kw('this'), '.page.', fn('getByRole'), '(', st('"listitem"'), ').', fn('filter'), '({ hasText: n }); }'],
    ['  ', fn('emptyState'), '() { ', kw('return'), ' ', kw('this'), '.page.', fn('getByText'), '(/no files/i); }'],
    ['}'],
  ]
)

const day11 = makeSimpleDay(11, 'pw', 'Fixtures & Authentication', '3h 30m',
  'Every test logging in manually is slow and fragile. Build a storageState fixture that authenticates once and reuses the session across all tests.',
  '20 tests logging in manually = 20x slower. storageState authenticates once, every test starts ready.',
  [
    [cm('// setup/auth.ts — runs ONCE before the entire suite')],
    [kw('async'), ' ', kw('function'), ' ', fn('globalSetup'), '() {'],
    ['  ', kw('const'), ' browser ', op('='), ' ', kw('await'), ' chromium.', fn('launch'), '();'],
    ['  ', kw('const'), ' page ', op('='), ' ', kw('await'), ' browser.', fn('newPage'), '();'],
    ['  ', kw('await'), ' page.', fn('goto'), '(', st('"https://lido.app/login"'), ');'],
    ['  ', kw('await'), ' page.', fn('getByLabel'), '(', st('"Email"'), ').', fn('fill'), '(process.env.LIDO_EMAIL!);'],
    ['  ', kw('await'), ' page.', fn('context'), '().', fn('storageState'), '({ path: ', st('"auth.json"'), ' });'],
    ['  ', kw('await'), ' browser.', fn('close'), '();'],
    ['}'],
  ]
)

const day12 = makeSimpleDay(12, 'pw', 'Drag & Drop + Advanced Interactions', '4h',
  'Most QA courses skip drag and drop. You are doing it because Lido requires it. Master dragTo() and the mouse API fallback for canvas-based interactions.',
  'Drag and drop proves you handle complex UI that most junior QA engineers skip.',
  [
    [cm('// Try dragTo first (HTML5 drag events)')],
    [kw('await'), ' source.', fn('dragTo'), '(target);'],
    [''],
    [cm('// Mouse API fallback for canvas-based apps')],
    [kw('const'), ' box ', op('='), ' ', kw('await'), ' source.', fn('boundingBox'), '();'],
    [kw('await'), ' page.mouse.', fn('move'), '(box!.x + box!.width/', nu('2'), ', box!.y + box!.height/', nu('2'), ');'],
    [kw('await'), ' page.mouse.', fn('down'), '();'],
    [kw('await'), ' page.mouse.', fn('move'), '(', nu('600'), ', ', nu('400'), ', { steps: ', nu('20'), ' });'],
    [kw('await'), ' page.mouse.', fn('up'), '();'],
  ]
)

const day13 = makeSimpleDay(13, 'pw', 'CI, Reports & Debugging', '3h 30m',
  'Your tests are solid. Make them professional — GitHub Actions runs them on every push, HTML report shows what happened, trace viewer debugs failures.',
  'Tests no one runs are tests no one trusts. CI proves your suite runs green on every commit.',
  [
    [cm('# .github/workflows/playwright.yml')],
    [cm('name: Playwright Tests')],
    [cm('on: [push, pull_request]')],
    [cm('jobs:')],
    [cm('  test:')],
    [cm('    runs-on: ubuntu-latest')],
    [cm('    steps:')],
    [cm('      - uses: actions/checkout@v4')],
    [cm('      - run: npm ci && npx playwright install --with-deps')],
    [cm('      - run: npx playwright test')],
    [cm('        env:')],
    [cm('          LIDO_EMAIL: ${{ secrets.LIDO_EMAIL }}')],
    [cm('          LIDO_PASSWORD: ${{ secrets.LIDO_PASSWORD }}')],
  ]
)

// ─── DAY 14 DATA ───────────────────────────────────────────────────────────
const day14 = {
  id: 14, phase: 'lido', title: 'Lido Capstone — Full Suite', totalTime: '6h',
  subtitle: 'Everything from Days 1–13 comes together. Write 25+ production-quality tests for Lido covering all 5 features — file creation, sorting, sheet management, deletion, and drag & drop.',
  chips: ['⏱ ~6 hrs', '🎯 All 5 Lido suites', '📦 25+ tests', '🐺 Portfolio piece'],
  thread: [
    {
      label: 'Suite 01 — Create File',
      heading: '4 tests: happy path, duplicate, empty name, long name',
      body: 'Each test uses generateFileName() for unique names, the filesPage fixture, and beforeEach that cleans state.',
      why: 'WHY: These tests catch if the create dialog is broken, validation is missing, or duplicate detection fails.',
      code: [
        [fn('test'), '(', st('"01-01: creates file @smoke"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('const'), ' name ', op('='), ' ', fn('generateFileName'), '();'],
        ['  ', kw('await'), ' filesPage.', fn('createFile'), '(name);'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileByName'), '(name)).', fn('toBeVisible'), '();'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileCount'), '()).', fn('toHaveCount'), '(', nu('1'), ');'],
        ['});'],
        [''],
        [fn('test'), '(', st('"01-02: error for duplicate name"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('const'), ' name ', op('='), ' ', fn('generateFileName'), '();'],
        ['  ', kw('await'), ' filesPage.', fn('createFile'), '(name);'],
        ['  ', kw('await'), ' filesPage.', fn('createFile'), '(name); ', cm('// duplicate')],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('errorMessage'), '()).', fn('toBeVisible'), '();'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileCount'), '()).', fn('toHaveCount'), '(', nu('1'), '); ', cm('// still 1')],
        ['});'],
      ],
    },
    {
      label: 'Suite 02 — Sort Files',
      heading: '4 tests: name A-Z, date desc, empty state, single file',
      body: 'Sort tests create files in random order then assert DOM order changes. The empty state test deletes everything first.',
      why: 'WHY: Sort bugs often work for 2 items but fail for 3+, or they sort by the wrong criterion.',
      code: [
        [fn('test'), '(', st('"02-01: sorts files A-Z @smoke"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('await'), ' filesPage.', fn('createFiles'), '([', st('"Zebra"'), ', ', st('"Apple"'), ', ', st('"Mango"'), ']);'],
        ['  ', kw('await'), ' filesPage.', fn('sortByName'), '(', st('"asc"'), ');'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileCount'), '().', fn('first'), '()).', fn('toContainText'), '(', st('"Apple"'), ');'],
        ['});'],
        [''],
        [fn('test'), '(', st('"02-03: empty state when no files"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('await'), ' filesPage.', fn('deleteAllFiles'), '();'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('emptyState'), '()).', fn('toBeVisible'), '();'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileCount'), '()).', fn('toHaveCount'), '(', nu('0'), ');'],
        ['});'],
      ],
    },
    {
      label: 'Suite 03 — Sheet Management',
      heading: '4 tests: create, switch tabs, duplicate error, default sheet',
      body: 'Sheet tests open a file first using filesPage.createAndOpenFile() which returns a SheetPage.',
      why: 'WHY: If adding a sheet breaks navigation or creates duplicates, users lose work.',
      code: [
        [fn('test'), '(', st('"03-01: creates new sheet @smoke"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('const'), ' sp ', op('='), ' ', kw('await'), ' filesPage.', fn('createAndOpenFile'), '(', fn('generateFileName'), '());'],
        ['  ', kw('const'), ' sheetName ', op('='), ' ', fn('generateSheetName'), '();'],
        ['  ', kw('await'), ' sp.', fn('addSheet'), '(sheetName);'],
        ['  ', kw('await'), ' ', fn('expect'), '(sp.', fn('tabByName'), '(sheetName)).', fn('toBeVisible'), '();'],
        ['  ', kw('await'), ' ', fn('expect'), '(sp.', fn('activeTab'), '()).', fn('toHaveText'), '(sheetName);'],
        ['});'],
      ],
    },
    {
      label: 'Suite 04 — Delete',
      heading: '5 tests: delete file, cancel keeps file, delete sheet, last sheet protected',
      body: 'Delete tests always cover happy path AND safety cases. Cancel must abort, not proceed.',
      why: 'WHY: Delete bugs are catastrophic — users lose data. These protect the most dangerous feature area.',
      code: [
        [fn('test'), '(', st('"04-01: deletes file @smoke"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('const'), ' name ', op('='), ' ', fn('generateFileName'), '();'],
        ['  ', kw('await'), ' filesPage.', fn('createFile'), '(name);'],
        ['  ', kw('await'), ' filesPage.', fn('deleteFile'), '(name);'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileByName'), '(name)).', fn('not'), '.', fn('toBeVisible'), '();'],
        ['});'],
        [''],
        [fn('test'), '(', st('"04-02: cancel delete keeps the file"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('await'), ' filesPage.', fn('openDeleteDialog'), '(name);'],
        ['  ', kw('await'), ' filesPage.', fn('cancelDeleteDialog'), '();'],
        ['  ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileByName'), '(name)).', fn('toBeVisible'), '(); ', cm('// still there')],
        ['});'],
      ],
    },
    {
      label: 'Suite 05 — Drag & Drop',
      heading: '4 tests: drop component, reposition, invalid zone, multiple coexist',
      body: 'Drag tests open a file, navigate to a sheet, then perform drag operations. Always assert DOM state after drop.',
      why: 'WHY: The hardest suite to write and the most impressive to show. Proves you handle complex UI.',
      code: [
        [fn('test'), '(', st('"05-01: drops Chart onto canvas @smoke"'), ', ', kw('async'), ' ({ filesPage }) ', op('=>'), ' {'],
        ['  ', kw('const'), ' sp ', op('='), ' ', kw('await'), ' filesPage.', fn('createAndOpenFile'), '(', fn('generateFileName'), '());'],
        ['  ', kw('const'), ' before ', op('='), ' ', kw('await'), ' sp.', fn('getComponentCount'), '();'],
        ['  ', kw('await'), ' sp.', fn('dropComponent'), '(', st('"Chart"'), ');'],
        ['  ', kw('await'), ' ', fn('expect'), '(sp.', fn('componentOnCanvas'), '(', st('"Chart"'), ')).', fn('toBeVisible'), '({ timeout: ', nu('10000'), ' });'],
        ['  ', fn('expect'), '(', kw('await'), ' sp.', fn('getComponentCount'), '()).', fn('toBe'), '(before + ', nu('1'), ');'],
        ['});'],
      ],
    },
  ],
  tasks: [
    { title: 'Review all POM methods — fix any that do not work', desc: 'Run sanity tests for every FilesPage and SheetPage method before writing the full suite.', time: '45 min', type: 'build' },
    { title: 'Write Suite 01 — Create File (4 tests)', desc: 'Happy path, duplicate error, empty name disabled, long name graceful.', time: '50 min', type: 'build' },
    { title: 'Write Suite 02 — Sort Files (4 tests)', desc: 'A-Z sort, date desc, empty state, single file stability.', time: '50 min', type: 'build' },
    { title: 'Write Suite 03 — Sheet Management (4 tests)', desc: 'Create sheet, switch tabs, duplicate prevention, default sheet on new file.', time: '50 min', type: 'build' },
    { title: 'Write Suite 04 — Delete (5 tests)', desc: 'Delete file, cancel keeps, delete sheet, last sheet protected, all deleted shows empty state.', time: '55 min', type: 'build' },
    { title: 'Write Suite 05 — Drag & Drop (4 tests)', desc: 'Drop to canvas, reposition, invalid zone, multiple coexist.', time: '70 min', type: 'build' },
    { title: 'Run all tests and fix failures', desc: 'npx playwright test — fix any red tests, aim for all green.', time: '30 min', type: 'build' },
    { title: 'Tag @smoke tests and verify', desc: 'Add @smoke to 5 critical tests. Run: npx playwright test --grep @smoke', time: '10 min', type: 'build' },
    { title: 'Push final version and check CI', desc: 'Final commit, push, watch GitHub Actions, confirm green badge.', time: '15 min', type: 'build' },
    { title: 'Final quiz — no notes', desc: 'Complete the Day 14 knowledge check.', time: '10 min', type: 'read' },
  ],
  challenges: [
    { title: 'Challenge 1 — Suite 01 fully passing', diff: 'easy', prompt: 'Make all 4 Suite 01 tests pass end-to-end. Use --headed --debug to fix locator issues. Document what you adjusted and why.', hint: 'npx playwright test tests/01-create-file.spec.ts --headed --debug', code: [[cm('// Run the suite, fix locators, document changes')]], solution: [[cm('// All 4 tests green + locator notes as comments')]] },
    {
      title: 'Challenge 2 — Data-driven sort test', diff: 'medium',
      prompt: "Use test.each to run the sort test for both asc and desc. Each iteration creates 3 files, sorts, and asserts the first item is correct.",
      hint: "test.each(cases)('sort $order', async ({ order, expectedFirst }, { filesPage }) => {})",
      code: [
        [kw('const'), ' sortCases ', op('='), ' ['],
        ['  { order: ', st('"asc"'), ' ', kw('as'), ' ', kw('const'), ', expectedFirst: ', st('"Apple"'), ' },'],
        ['  { order: ', st('"desc"'), ' ', kw('as'), ' ', kw('const'), ', expectedFirst: ', st('"Zebra"'), ' },'],
        ['];'],
      ],
      solution: [
        [fn('test'), '.', fn('each'), '(sortCases)('],
        ['  ', st('"sort ${order} shows ${expectedFirst} first"'), ','],
        ['  ', kw('async'), ' ({ order, expectedFirst }, { filesPage }) ', op('=>'), ' {'],
        ['    ', kw('await'), ' filesPage.', fn('createFiles'), '([', st('"Zebra"'), ', ', st('"Apple"'), ', ', st('"Mango"'), ']);'],
        ['    ', kw('await'), ' filesPage.', fn('sortByName'), '(order);'],
        ['    ', kw('await'), ' ', fn('expect'), '(filesPage.', fn('fileCount'), '().', fn('first'), '()).', fn('toContainText'), '(expectedFirst);'],
        ['  }'],
        [');'],
      ],
    },
    { title: 'Challenge 3 — Write your README', diff: 'medium', prompt: 'Write a professional README.md with: CI badge, test coverage table, setup instructions, run commands, and architecture notes.', hint: 'CI badge: ![CI](https://github.com/USER/REPO/actions/workflows/playwright.yml/badge.svg)', code: [[cm('// Write README.md with all required sections')]], solution: [[cm('// README: badge, coverage table, setup, run commands, architecture')]] },
  ],
  quiz: [
    { q: 'Purpose of beforeEach in test suites?', opts: ['Runs after each test', 'Runs once before all tests', 'Runs before each test — ideal for resetting state', 'Skips tests conditionally'], correct: 2, explanation: 'beforeEach runs before every test. Deleting all files ensures each test starts with a clean slate.' },
    { q: "Why use generateFileName() instead of hardcoding 'Budget'?", opts: ["Hardcoded names break Playwright", "Unique names prevent tests from interfering with each other", "TypeScript requires it", "Generated names are faster"], correct: 1, explanation: "If two tests both create 'Budget', they interfere. Unique timestamp-based names eliminate this entirely." },
    { q: 'What is the @smoke tag for?', opts: ['Makes tests faster', 'A curated subset for quick core verification', 'Enables parallel execution', 'Required by CI'], correct: 1, explanation: 'Smoke tests run in minutes and verify core functionality. Full suite for thorough coverage, smoke for quick sanity.' },
    { q: "Why test 'cancel keeps the file' in Suite 04?", opts: ['Tests cancel dialogs exist', 'Verifies users who change their mind do not lose data — cancel must abort', 'Makes the suite longer', 'Cancel is a new feature'], correct: 1, explanation: 'If cancel does not abort deletion, users lose data. This test protects that critical behavior.' },
    { q: 'What should your final GitHub repo contain?', opts: ['Just test files', '5 suites, POM, fixtures, testData, CI workflow, .env.example, and README', 'Only the README', 'playwright.config.ts only'], correct: 1, explanation: 'A complete portfolio repo has everything: working tests, clean architecture, CI proof, and a README.' },
  ],
}

export const DAYS = [day1, day2, day3, day4, day5, day6, day7, day8, day9, day10, day11, day12, day13, day14]
