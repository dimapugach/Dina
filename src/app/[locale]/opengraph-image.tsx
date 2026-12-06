import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Dina Griman — Licensed Insurance Broker, Winnipeg";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#10243A 0%,#10243A 60%,#176B59 100%)", color: "white" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ width: 96, height: 96, borderRadius: 22, background: "#C5A46D", color: "#10243A", fontSize: 44, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>DG</div>
          <div style={{ fontSize: 30, color: "#E2CFA4", letterSpacing: 4 }}>LICENSED INSURANCE BROKER</div>
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, marginTop: 40 }}>Dina Griman</div>
        <div style={{ fontSize: 40, marginTop: 12, color: "rgba(255,255,255,.85)" }}>Protect What Matters Most</div>
        <div style={{ fontSize: 28, marginTop: 36, color: "#E2CFA4" }}>Winnipeg, Manitoba · Since 2014 · English · Russian · Hebrew</div>
      </div>
    ),
    size,
  );
}
