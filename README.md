# Liquid Bottom Actions

A focused React package for mobile bottom actions: a soft blur gradient, liquid-glass navigation cluster, and one floating primary action. It supports a `home` layout with three navigation actions plus a primary action, and a `detail` layout with leading, center, and trailing floating actions.

## Install

```bash
npm install @your-scope/liquid-bottom-actions
```

```tsx
import { LiquidBottomActions } from "@your-scope/liquid-bottom-actions";
import "@your-scope/liquid-bottom-actions/styles.css";
```

## Usage

```tsx
<LiquidBottomActions
  mode="home"
  theme="system"
  items={[
    { id: "home", label: "Home", icon: <HomeIcon />, active: true },
    { id: "search", label: "Search", icon: <SearchIcon /> },
    { id: "inbox", label: "Inbox", icon: <InboxIcon />, badge: "2" },
  ]}
  primaryAction={{
    id: "create",
    label: "Create",
    icon: <PlusIcon />,
    onClick: openComposer,
  }}
/>
```

```tsx
<LiquidBottomActions
  mode="detail"
  leadingAction={{ id: "back", label: "Back", icon: <BackIcon /> }}
  items={[
    { id: "reply", label: "Reply", icon: <ReplyIcon /> },
    { id: "save", label: "Save", icon: <SaveIcon /> },
  ]}
  primaryAction={{ id: "send", label: "Send", icon: <SendIcon /> }}
/>
```

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `items` | `LiquidActionItem[]` | required | First three render in `home`; first two render in `detail`. |
| `primaryAction` | `LiquidActionItem` | undefined | Renders as the separated right-side action. |
| `leadingAction` | `LiquidActionItem` | undefined | Used by the `detail` layout. |
| `mode` | `"home" \| "detail"` | `"home"` | Switches between home navigation and opened-screen layout. |
| `theme` | `"system" \| "light" \| "dark"` | `"system"` | Controls light/dark glass colors. |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | Adjusts button sizes. |
| `position` | `"fixed" \| "absolute" \| "sticky"` | `"fixed"` | Use `absolute` inside phone previews or nested app shells. |
| `inset` | `number \| string` | `14px` | Bottom spacing above the safe-area inset. |
| `tint` | `string` | glass white | CSS color for the glass surface. |
| `glow` | `string` | blue glow | CSS color for the primary glow. |

The visible controls are intrinsically sized: the navigation capsule only takes the space required by the rendered actions, then the full action group is centered. The full-width root is only used as a positioning and fade layer.

## Demo

Run `npm run dev` to explore the interactive demo. It includes Home and Detail layouts, light and dark themes, selectable navigation items, and working Compose, Back, and Send actions.

[![Animated preview of the Liquid Bottom Actions walkthrough](docs/video/liquid-bottom-actions-preview.gif)](https://raw.githubusercontent.com/nd28/liquid-bottom-actions/main/docs/video/liquid-bottom-actions-demo.webm)

## Publish

Before publishing, replace `@your-scope/liquid-bottom-actions` in `package.json` and this README with your own NPM scope or package name.

```bash
npm install
npm run build
npm login
npm publish --access public
```
