# Court Click — Clerk Dashboard

Next.js (App Router) + TypeScript + Ant Design implementation of the
"Court Click" clerk order-management dashboard.

## Getting started

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run lint
```

Requires Node 18.18+ (Node 20/22 recommended).

## What's implemented

Built directly from your screenshots of the Figma file:

- **Orders table** — user info (with copy-to-clipboard), court complex,
  products/pricing, order date with "days since payment", status
  (dropdown + colored pill), View/E-sign actions, tags, and clerk
  assignment — matching the columns and layout in the screenshot.
- **Filter sidebar** — District → Court Establishment (cascading) → Product.
- **Column filter popovers** — Status, Tags, and Clerk headers open a
  checkbox filter panel with Reset Filter / Apply, matching the dropdown
  screenshots.
- **Tag system** — add/remove tags per order (closable pills), a tag
  management panel (edit/delete), and a "Create New Tag" modal with the
  11-color palette, live preview, matching the Support Tags screenshots.
- **Order Details modal** — Applicant/Case Number/Case Name/CNR/etc. with
  a "Copy Details" button.
- Loading is instant here since data is mocked client-side; see
  `lib/mockOrders.ts` for where to wire in a real API and where a loading
  skeleton would go once that's async.

## Folder structure

```
src/
  app/
    page.tsx              # dashboard route
    layout.tsx             # AntdRegistry + ConfigProvider + theme
  components/layout/       # AppHeader, AppFooter, AppShell
  features/orders/
    OrdersTable.tsx          # main table — composes everything below
    FilterPanel.tsx           # District/Court Establishment/Product sidebar
    CheckboxFilterPanel.tsx    # reusable filter popover (Status/Tags/Clerk)
    TagPill.tsx                 # colored, closable tag chip
    StatusPill.tsx               # colored status chip
    TagManagePanel.tsx            # tag list with edit/delete
    CreateTagModal.tsx             # "Support Tags" create modal
    OrderDetailsModal.tsx           # order details panel
  lib/
    mockOrders.ts             # mock data — matches the 3 rows in your screenshot
    mockTags.ts                 # tag catalog — matches your Support Tags list
    tagColors.ts                  # the 11-color palette from the color picker
    theme.ts                        # Ant Design tokens (colors, radius, font)
  types/order.ts             # Order, OrderTag, OrderStatus, OrderDetails
```

## What I could not verify

I don't have a way to render the app and screenshot it for pixel comparison
in this environment (no headless browser / network access to one), so this
was built by matching your screenshots as closely as possible in code —
colors were eyeballed from the images, not pulled from Figma's inspector.
Before you submit, run `npm run dev`, open Figma side-by-side, and check:

- [ ] Exact colors — replace the hex values in `lib/tagColors.ts` and
      `lib/theme.ts` (primary `#3F1730`, status colors) with Figma's real
      values from the Inspect panel
- [ ] Exact spacing/padding in table cells and modals
- [ ] Font (currently system font stack — swap in the real typeface)
- [ ] Any screens not covered here (this covers the table, filters, tag
      management, and order details — if there are more screens/frames in
      the file, e.g. login, empty/loading states shown elsewhere, add those
      as new folders under `features/`)
- [ ] Responsive behavior on tablet/mobile — the table currently scrolls
      horizontally (`scroll={{ x: 1500 }}`) below ~1500px; check if Figma
      shows a different mobile layout (e.g. cards instead of a table) and
      swap in a `useBreakpoint()`-driven layout if so
- [ ] Real status options — I inferred "processing"/"ready" beyond the three
      shown (cancelled/order placed/payment completed); confirm the full set
      with whoever owns the design

## Wiring up a real backend

Everything currently lives in React state (`useState` in `OrdersTable.tsx`)
seeded from `lib/mockOrders.ts` / `lib/mockTags.ts`. To connect a real API:

1. Replace the mock arrays with a `fetch`/API call in a `useEffect` or
   (better) a small `lib/api.ts` module, following the `AsyncState<T>`
   pattern (loading/error/success) so you can show `Skeleton`/`Result`
   states while data loads.
2. Turn the `update*`/`delete*`/`addTagToOrder` functions in
   `OrdersTable.tsx` into calls that hit the API, then update local state
   on success (optimistic update for the bonus points).

## Before you submit

- [ ] Colors/spacing verified against Figma's Inspect panel
- [ ] All screens/frames in the Figma file implemented
- [ ] Tested at mobile / tablet / desktop widths
- [ ] `npm run build` and `npm run lint` are clean (both pass as of this
      commit)
- [ ] Meaningful, incremental git commits
- [ ] Deployed (Vercel is easiest: `vercel --prod`) and the URL works
- [ ] README updated with any real setup steps / env vars

## Bonus (optional, per the brief)

- Unit tests: `vitest` + `@testing-library/react` for `OrdersTable`'s
  filter logic and `TagPill`/`StatusPill`
- Dark mode: `ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}`
- Optimistic UI: already partially modeled — `updateOrder`/`deleteOrder`
  update local state immediately; wire them to real API calls that roll
  back on failure
