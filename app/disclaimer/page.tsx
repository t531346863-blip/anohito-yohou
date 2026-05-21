import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "この診断について",
  description: "あの人予報は、恋愛を楽しむためのエンタメ診断です。",
};

export default function DisclaimerPage() {
  return (
    <main className="info-shell">
      <section className="info-card">
        <p className="info-kicker">あの人予報</p>
        <h1>この診断について</h1>
        <p>
          あの人予報は、恋愛や返信待ちの時間を少しだけ軽くするためのエンタメ診断です。
          結果は相手の気持ちを断定したり、恋愛の成否を保証したりするものではありません。
        </p>
        <p>
          不安なときほど、診断結果を「絶対の答え」ではなく、自分の気持ちを整理する小さなきっかけとして楽しんでください。
        </p>
        <ul>
          <li>高圧的な断言や不安をあおる表現は避けます。</li>
          <li>相手への連絡は、無理のない範囲で行ってください。</li>
          <li>つらさが強いときは、信頼できる人に相談することも大切です。</li>
        </ul>
        <Link className="info-link" href="/">
          診断に戻る
        </Link>
      </section>
    </main>
  );
}
