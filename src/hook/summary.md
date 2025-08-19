# useWindowSize Hook

## Problems:
- Event listener created inline in `addEventListener` → cannot be cleaned up.
- Missing cleanup → memory leaks.
- Hook runs on every render (no deps).
- `window` can be `undefined`.
- State typed too loosely.

## Fixes:
- Declared `handleResize` function and cleaned up properly.
- Added dependency array `[]`.
- Added type safety (`typeof window !== "undefined"`).
- Strongly typed state with `{ width: number; height: number }`.
