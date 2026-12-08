import { ImageResponse } from "next/og";
import { LOGO_VIEWBOX, MARK_PATH, WORD_PATH, DOT } from "@/components/brand/logo-paths";

export function GET() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: "#E3ECFF", padding: 48 }}>
      <div style={{ display: "flex", width: "100%", alignItems: "center", justifyContent: "center", background: "white", borderRadius: 40 }}>
        <svg viewBox={LOGO_VIEWBOX} width="610" height="200">
          <path d={MARK_PATH + WORD_PATH} fill="#0F1045" />
          <circle cx={DOT.cx} cy={DOT.cy} r={DOT.r} fill="#FF5C5C" />
        </svg>
      </div>
    </div>, { width: 1200, height: 630 },
  );
}
