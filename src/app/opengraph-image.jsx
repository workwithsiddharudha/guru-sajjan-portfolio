import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.fullName} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#09090b",
          color: "#f4f4f5",
        }}
      >
        <div style={{ display: "flex", fontSize: 32, color: "#2997ff" }}>
          {siteConfig.domain}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92 }}>{siteConfig.fullName}</div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 16, color: "#a1a1aa" }}>
            {siteConfig.tagline}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30 }}>{siteConfig.role}</div>
      </div>
    ),
    size
  );
}
