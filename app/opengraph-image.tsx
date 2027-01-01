import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name}: every lead answered in 30 seconds`;
export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "radial-gradient(60% 60% at 75% 35%, rgba(198,244,50,.18), #0a0a0b 70%)", color: "#ededef" }}>
        <div style={{ fontSize: 32, fontWeight: 600 }}>{site.name}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>
          <span>Every lead answered</span><span style={{ color: "#c6f432" }}>in 30 seconds.</span>
        </div>
        <div style={{ fontSize: 28, color: "#9a9aa3" }}>AI agents + websites for clinics, real estate and home services</div>
      </div>
    ),
    size
  );
}
