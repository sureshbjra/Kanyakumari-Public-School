export const dynamic = "force-static";
import { ImageResponse } from "next/og";

export const alt = "Kanyakumari Public School: ICSE & ISC since 1980";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "linear-gradient(160deg, #0b1528 0%, #13203a 70%, #26395c 100%)",
          color: "white",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", right: 90, top: 90, width: 220, height: 220, borderRadius: 220, background: "linear-gradient(#e6c886, #b98d3e)", display: "flex" }} />
        <div style={{ fontSize: 30, color: "#dcbf83", letterSpacing: 4 }}>ICSE · ISC · NURSERY TO GRADE 12</div>
        <div style={{ fontSize: 84, fontWeight: 800, marginTop: 20, lineHeight: 1.05 }}>Kanyakumari Public School</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#c8d2e3" }}>Rooted in Excellence Since 1980</div>
        <div style={{ fontSize: 28, marginTop: 40, display: "flex", background: "rgba(255,255,255,0.15)", padding: "14px 28px", borderRadius: 999, alignSelf: "flex-start" }}>
          Admissions open 2027–28 · Kottaram East, Kanyakumari
        </div>
      </div>
    ),
    size,
  );
}
