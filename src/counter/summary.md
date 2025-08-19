# Counter Component

## Problems:
- `useState(0 as any)` → bad typing (`any` hides errors).
- `useEffect` missing cleanup (`setInterval` keeps running).
- `count + 1` inside `setInterval` → stale closure, doesn’t increment correctly.
- No accessible label for the button.

## Fixes:
- Typed state: `useState<number>(0)`.
- Used functional state update (`prev => prev + 1`) to avoid stale closure.
- Added cleanup with `clearInterval`.
- Added `aria-label` to button for screen readers.
- Tailwind classes improve visibility.
