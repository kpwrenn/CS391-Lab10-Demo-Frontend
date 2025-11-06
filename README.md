# Next.js + Jest Testing Demo

A minimal Next.js project that demonstrates frontend testing with Jest and React Testing Library.

## What you'll show in class (10–15 minutes)

1) **Run the app** (optional)
   ```bash
   npm install
   npm run dev
   ```
   Visit http://localhost:3000 and click the counter.

2) **Run tests**
   ```bash
   npm test
   ```
   - Point out: jsdom environment, RTL queries (`getByRole`, `getByText`), user events.

3) **Live edit & re-run**
   - Change the `Counter` component (e.g., start value), re-run tests to show failing/passing behavior.
   - Add an extra assertion in `Counter.test.js` and run `npm test:watch`.

## Student walkthrough

### 0) Install
```bash
npm install
```

### 1) Project layout
```
components/Counter.jsx        # simple interactive component
pages/index.js                # home page rendering the Counter
utils/sum.js                  # tiny pure function
__tests__/Counter.test.js     # component tests (RTL)
__tests__/sum.test.js         # pure function unit test
jest.config.js                # Jest config
jest.setup.js                 # extends expect with jest-dom
babel.config.json             # next/babel preset for jest
```

### 2) Run all tests
```bash
npm test
```

### 3) Watch mode
```bash
npm run test:watch
```

### 4) Coverage (optional)
```bash
npm run test:coverage
```

## Teaching notes
- Prefer **queries by role/text** to mirror user behavior.
- Show **user-event** vs `fireEvent` for realistic interactions.
- Keep pure logic (like `sum.js`) easy to test without React.

## FAQ
- Why not `next/jest`? For a minimal intro, Babel + jsdom is enough.
- Can we test pages? Yes, but start with small components first.
