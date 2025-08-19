# Form Component

## Problems:
- Mixed validation logic in `useEffect` (ran every render).
- `useEffect` missing dependency array.
- Event typed as `any` instead of `FormEvent<HTMLFormElement>`.
- Input missing `<label>` → inaccessible.
- Error not linked to input with `aria-describedby`.

## Fixes:
- Validation moved into `handleSubmit` - user action driven, no `useEffect`.
- Proper event typing.
- Added `<label>` and associated with `htmlFor`.
- Linked error with `aria-describedby`.
- Clearer error messages and styling.
