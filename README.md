# Habit Sketchbook

**Live demo:** [https://ryadlagdim.github.io/habit-tracker/](https://ryadlagdim.github.io/habit-tracker/)

A hand-drawn style habit tracker in plain HTML, CSS and JavaScript. Add habits, tick off the last 7 days, and watch your streak grow.

![Desktop](screenshots/desktop.png)

<img src="screenshots/mobile.png" alt="Mobile view" width="260">

## Features

- Create, rename and delete habits (full CRUD), tick or untick any of the last 7 days
- Streak counter that counts consecutive days (today does not break a streak until it is over)
- Saved in your browser with `localStorage`. There is no server and no account.
- Validation: names are trimmed, limited to 40 characters, de-duplicated, max 30 habits
- Safe rendering: everything is inserted with `textContent`, never `innerHTML`
- Safe with blocked or corrupt storage; malformed saved data is cleaned on load
- Responsive from 375px phones to wide desktops, keyboard accessible, respects reduced motion

## Run

Open `index.html` in a browser. No build step.

## Tests

```bash
npm test
```

17 checks on the store logic: validation, CRUD, streaks, persistence, corrupt and malicious saved data, missing or full storage.

## Structure

```
index.html    page
styles.css    notebook look
habits.js     store and streak logic (no DOM)
app.js        rendering and events
tests/        node tests
```

## License

MIT
