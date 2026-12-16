import type { CSSProperties, ReactNode } from "react";
import "./styles.css";

export type LiquidActionItem = {
  id: string;
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
  badge?: ReactNode;
  ariaLabel?: string;
};

export type LiquidBottomActionsProps = {
  items: LiquidActionItem[];
  primaryAction?: LiquidActionItem;
  leadingAction?: LiquidActionItem;
  mode?: "home" | "detail";
  theme?: "system" | "light" | "dark";
  density?: "comfortable" | "compact";
  position?: "fixed" | "absolute" | "sticky";
  inset?: number | string;
  tint?: string;
  glow?: string;
  className?: string;
  style?: CSSProperties;
};

const toCssSize = (value: number | string | undefined) =>
  typeof value === "number" ? `${value}px` : value;

const renderButton = (
  action: LiquidActionItem,
  variant: "nav" | "primary" | "side",
) => (
  <button
    key={action.id}
    type="button"
    className={[
      "lba-button",
      `lba-button--${variant}`,
      action.active ? "is-active" : "",
    ]
      .filter(Boolean)
      .join(" ")}
    aria-label={action.ariaLabel ?? action.label}
    aria-current={variant === "nav" && action.active ? "page" : undefined}
    aria-pressed={
      variant !== "nav" && action.active !== undefined
        ? action.active
        : undefined
    }
    disabled={action.disabled}
    onClick={action.onClick}
  >
    <span className="lba-button__shine" aria-hidden="true" />
    <span className="lba-button__icon" aria-hidden="true">
      {action.icon}
    </span>
    {variant === "nav" ? (
      <span className="lba-button__label">{action.label}</span>
    ) : null}
    {action.badge != null && action.badge !== false ? (
      <span className="lba-button__badge">{action.badge}</span>
    ) : null}
  </button>
);

export function LiquidBottomActions({
  items,
  primaryAction,
  leadingAction,
  mode = "home",
  theme = "system",
  density = "comfortable",
  position = "fixed",
  inset,
  tint,
  glow,
  className,
  style,
}: LiquidBottomActionsProps) {
  const visibleItems = items.slice(0, mode === "home" ? 3 : 2);
  const activeIndex = visibleItems.findIndex((item) => item.active);
  const cssVars = {
    "--lba-inset": toCssSize(inset),
    "--lba-tint": tint,
    "--lba-glow": glow,
    "--lba-active-index": activeIndex,
    ...style,
  } as CSSProperties;

  return (
    <nav
      className={[
        "lba-root",
        `lba-root--${mode}`,
        `lba-root--${density}`,
        `lba-root--${position}`,
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={cssVars}
      data-theme={theme}
      aria-label="Primary actions"
    >
      <div className="lba-backdrop" aria-hidden="true" />
      <div className="lba-shell">
        {mode === "detail" && leadingAction ? (
          <div className="lba-zone lba-zone--side">
            {renderButton(leadingAction, "side")}
          </div>
        ) : null}

        <div
          className="lba-zone lba-zone--nav"
          style={{ "--lba-item-count": visibleItems.length } as CSSProperties}
        >
          {visibleItems.map((item) => renderButton(item, "nav"))}
        </div>

        {primaryAction ? (
          <div className="lba-zone lba-zone--side">
            {renderButton(primaryAction, mode === "home" ? "primary" : "side")}
          </div>
        ) : null}
      </div>
    </nav>
  );
}
