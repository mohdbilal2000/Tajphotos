import type { ReactNode } from "react";

export type ThemeName = "sandstone" | "palace" | "rose" | "lake" | "indigo" | "studio";

/**
 * Scopes one of the page palettes from globals.css to a page. "sandstone" is the site default and
 * renders no attribute. Colour only: layout, type and components are shared across themes.
 */
export function Theme({ name, children }: { name: ThemeName; children: ReactNode }) {
  if (name === "sandstone") return <>{children}</>;
  return <div data-theme={name} className="bg-bg text-ink">{children}</div>;
}
