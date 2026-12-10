import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

/** Favicon: the Logo mark (dome in a lens) on the brass disc. Keep in step with ui/Logo.tsx. */
export default function Icon() {
  return new ImageResponse(
    (
      <svg width="512" height="512" viewBox="0 0 40 40">
        <rect width="40" height="40" fill="#141210" />
        <circle cx="20" cy="20" r="19" fill="#c9a227" />
        <path d="M20 8.5v4M12.5 29V22.5a7.5 7.5 0 0 1 15 0V29M10 29h20M16 29v-4.5a4 4 0 0 1 8 0V29" fill="none" stroke="#141210" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    { ...size },
  );
}
