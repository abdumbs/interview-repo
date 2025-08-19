# Theme Toggle Component

## Problems:
- Used `<div>` with `role="checkbox"` instead of `<button>`.
- No persistence → theme resets on reload.
- Ignores system preference (`prefers-color-scheme`).
- Does not apply theme to `<html>` → Tailwind dark mode won’t work.
- State typed as `string`, too loose.

## Fixes:
- Used proper `<button>` element.
- Typed state as `"light" | "dark"`.
- Initialized from system preference.
- Synced theme to `<html>` class (`document.documentElement`).
- Persisted theme in `localStorage`.
- Added accessible `aria-label`.
- Used user event as theme switch trigger.
