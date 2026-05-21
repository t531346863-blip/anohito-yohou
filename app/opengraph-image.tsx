import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background:
            "radial-gradient(circle at 18% 20%, rgba(255,255,255,.92) 0 10%, transparent 11%), linear-gradient(135deg, #ffd1df 0%, #fff2dc 52%, #ffdcea 100%)",
          color: "#7a4050",
          display: "flex",
          fontFamily: "sans-serif",
          height: "100%",
          justifyContent: "center",
          overflow: "hidden",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          style={{
            border: "6px solid rgba(255,255,255,.86)",
            borderRadius: 56,
            boxShadow: "0 28px 80px rgba(221,104,139,.25)",
            display: "flex",
            flexDirection: "column",
            gap: 22,
            padding: "62px 78px",
            width: 980,
            background: "rgba(255,255,255,.5)",
          }}
        >
          <div style={{ color: "#4d8fbe", fontSize: 36, fontWeight: 800 }}>夏の恋、応援中</div>
          <div
            style={{
              color: "#ff5d91",
              fontSize: 132,
              fontWeight: 900,
              lineHeight: 1,
              textShadow: "0 8px 0 white",
            }}
          >
            あの人予報
          </div>
          <div style={{ fontSize: 48, fontWeight: 800 }}>今日、あの人は私を好きになる？</div>
          <div
            style={{
              alignItems: "center",
              display: "flex",
              gap: 18,
              marginTop: 8,
            }}
          >
            <div
              style={{
                background: "#ff7fa8",
                borderRadius: 999,
                color: "white",
                fontSize: 34,
                fontWeight: 900,
                padding: "18px 32px",
              }}
            >
              今日の恋予報を見る
            </div>
            <div style={{ color: "#9a5466", fontSize: 30, fontWeight: 800 }}>恋の空気をそっと予報</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
