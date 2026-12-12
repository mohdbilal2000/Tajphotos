import { ImageResponse } from "next/og";
import { LOGO_MARK_PATH } from "@/components/ui/Logo";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

/** Favicon: the Logo mark in brass on ink. */
export default function Icon() {
  return new ImageResponse(
    (
      <svg width="512" height="512" viewBox="-10 -10 60 60">
        <rect x="-10" y="-10" width="60" height="60" fill="#141210" />
        <path fillRule="evenodd" d={LOGO_MARK_PATH} fill="#c9a227" />
      </svg>
    ),
    { ...size },
  );
}
