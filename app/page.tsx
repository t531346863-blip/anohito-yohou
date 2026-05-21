"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Cat,
  CloudSun,
  Heart,
  Mail,
  Share2,
  Sparkles,
  Star,
  Sun,
  Umbrella,
  Wind,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type Screen = "home" | "quiz" | "draw" | "result";
type ResultKey = "sunny" | "cloudy" | "drizzle" | "rain" | "mist" | "nightwind" | "clearing" | "afterrain";

type Choice = {
  label: string;
  score: Partial<Record<ResultKey, number>>;
};

type Result = {
  key: ResultKey;
  label: string;
  subtitle: string;
  percent: number;
  charm: string;
  luck: string;
  message: string;
  air: string;
  advice: string;
  icon: typeof Sun;
  className: string;
};

const questions: Array<{ question: string; choices: Choice[] }> = [
  {
    question: "あの人とは今どんな関係？",
    choices: [
      { label: "まだ話すだけ", score: { cloudy: 2, mist: 1 } },
      { label: "友達以上恋人未満", score: { cloudy: 2, clearing: 1 } },
      { label: "何度か会っている", score: { sunny: 2, nightwind: 1 } },
      { label: "最近少し距離を感じる", score: { rain: 2, mist: 1, afterrain: 1 } },
      { label: "元恋人", score: { rain: 2, mist: 2, afterrain: 1 } },
    ],
  },
  {
    question: "最近の連絡の空気は？",
    choices: [
      { label: "よく返ってくる", score: { sunny: 3 } },
      { label: "返事はあるけど少し遅い", score: { cloudy: 2, clearing: 1 } },
      { label: "既読はつくけど短い", score: { mist: 2, cloudy: 1 } },
      { label: "未読の時間が長い", score: { rain: 3, drizzle: 1 } },
      { label: "こちらからばかり送っている", score: { rain: 2, drizzle: 1 } },
    ],
  },
  {
    question: "あなたは今、どうしたい？",
    choices: [
      { label: "もっと近づきたい", score: { sunny: 2, clearing: 1 } },
      { label: "相手の気持ちを知りたい", score: { mist: 2 } },
      { label: "連絡したいけど迷っている", score: { nightwind: 2, drizzle: 1 } },
      { label: "少し待ったほうがいいか知りたい", score: { cloudy: 2, mist: 1 } },
      { label: "もう諦めるべきか悩んでいる", score: { rain: 3 } },
    ],
  },
  {
    question: "あの人の印象は？",
    choices: [
      { label: "優しいけど読めない", score: { mist: 2, nightwind: 1 } },
      { label: "マイペース", score: { cloudy: 2 } },
      { label: "忙しそう", score: { nightwind: 2, cloudy: 1 } },
      { label: "気分に波がある", score: { mist: 2, rain: 1 } },
      { label: "前より少し冷たい", score: { rain: 2, afterrain: 1 } },
    ],
  },
  {
    question: "今日のあなたの気持ちは？",
    choices: [
      { label: "期待している", score: { sunny: 2, clearing: 1 } },
      { label: "不安が強い", score: { rain: 2, drizzle: 1 } },
      { label: "寂しい", score: { drizzle: 2, nightwind: 1 } },
      { label: "少し落ち着いている", score: { nightwind: 2, cloudy: 1 } },
      { label: "もう疲れている", score: { rain: 3 } },
    ],
  },
];

const results: Record<ResultKey, Result> = {
  sunny: {
    key: "sunny",
    label: "晴れ",
    subtitle: "恋の空気が、ふわっと明るくなる日。",
    percent: 78,
    charm: "良縁小吉",
    luck: "小吉",
    message: "今日ほんと暑かったね。そっちは大丈夫？",
    air: "今日はあの人との空気が少しあたたかい日です。重く考えすぎず、自然な会話が入り口になりそうです。",
    advice: "短く明るい一言が向いています。",
    icon: Sun,
    className: "sunny",
  },
  cloudy: {
    key: "cloudy",
    label: "くもり",
    subtitle: "まだ気持ちは見えにくいけれど、終わりではない日。",
    percent: 55,
    charm: "恋待ち吉",
    luck: "吉",
    message: "最近忙しそうだけど、ちゃんと休めてる？",
    air: "あの人の気持ちは、まだ少し見えにくい状態です。嫌われているというより、相手も様子を見ているのかもしれません。",
    advice: "今日は答えを急がず、少し余白を残してみてください。",
    icon: CloudSun,
    className: "cloudy",
  },
  drizzle: {
    key: "drizzle",
    label: "小雨",
    subtitle: "少し不安になりやすい、繊細な恋の日。",
    percent: 46,
    charm: "想い守り",
    luck: "末吉",
    message: "今日も暑いから、ちゃんと水分とってね",
    air: "今日は返信の遅さが、いつもより気になりやすい日です。でも、不安だけで関係を決めつけなくても大丈夫。",
    advice: "気持ちをぶつけるより、やさしく短い一言が向いています。",
    icon: Umbrella,
    className: "drizzle",
  },
  rain: {
    key: "rain",
    label: "雨",
    subtitle: "今日は追いかけるより、自分の心を休ませる日。",
    percent: 34,
    charm: "お休み吉",
    luck: "小休吉",
    message: "今日は送らず、自分をゆっくり休ませる日にしよう",
    air: "今日は気持ちが相手に向きすぎて、自分が少し疲れやすい日です。",
    advice: "追いかけるより、自分の時間を戻すことが大切です。",
    icon: Umbrella,
    className: "rain",
  },
  mist: {
    key: "mist",
    label: "霧",
    subtitle: "本音が見えにくい、でも焦らなくていい日。",
    percent: 50,
    charm: "静観吉",
    luck: "半吉",
    message: "また時間あるとき話そう",
    air: "あの人の本音が見えにくい日です。期待していいのか、距離を置くべきなのか迷いやすいかもしれません。",
    advice: "今日は決定的な答えを出さず、相手の行動を静かに見てみてください。",
    icon: CloudSun,
    className: "mist",
  },
  nightwind: {
    key: "nightwind",
    label: "夜風",
    subtitle: "そっと想いが深まる、やさしい夜。",
    percent: 72,
    charm: "縁結び大吉",
    luck: "大吉",
    message: "今日もおつかれさま。暑かったし、ゆっくり休んでね",
    air: "静かだけれど、少し心が近づきやすい空気があります。深い話より、何気ないやさしさが残りやすい日です。",
    advice: "強く押すより、軽く気にかけるくらいがちょうどいいです。",
    icon: Wind,
    className: "nightwind",
  },
  clearing: {
    key: "clearing",
    label: "くもりのち晴れ",
    subtitle: "少しずつ、空気が明るくなっていく日。",
    percent: 68,
    charm: "進展吉",
    luck: "中吉",
    message: "今日ほんと暑かったね。外出てた？",
    air: "最初は少し距離を感じても、会話のきっかけがあれば空気は明るくなりそうです。",
    advice: "質問より、共有できる話題が向いています。",
    icon: CloudSun,
    className: "clearing",
  },
  afterrain: {
    key: "afterrain",
    label: "雨上がり",
    subtitle: "不安のあとに、やさしい光が差し込む日。",
    percent: 63,
    charm: "仲直り吉",
    luck: "吉",
    message: "そういえば、この前話してたやつ見つけたよ",
    air: "少し前まであった不安が、ゆっくりほどけていくような日です。",
    advice: "過去のことを蒸し返すより、普通の会話に戻すのがよさそうです。",
    icon: Sparkles,
    className: "afterrain",
  },
};

const features = [
  { title: "あの人との距離", text: "今のふたりの距離をチェック", icon: Heart },
  { title: "返信予報", text: "返信がくる時間や内容をお知らせ", icon: Mail },
  { title: "脈ありサイン", text: "見逃しがちなサインをチェック", icon: Sparkles },
];

function pickResult(answers: number[]): ResultKey {
  const totals = Object.keys(results).reduce(
    (acc, key) => ({ ...acc, [key]: 0 }),
    {} as Record<ResultKey, number>,
  );

  answers.forEach((choiceIndex, questionIndex) => {
    const score = questions[questionIndex]?.choices[choiceIndex]?.score ?? {};
    Object.entries(score).forEach(([key, value]) => {
      totals[key as ResultKey] += value ?? 0;
    });
  });

  const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]) as Array<[ResultKey, number]>;
  return sorted[0]?.[0] ?? "cloudy";
}

function KawaiiImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`fallback-illust ${className ?? ""}`} aria-label={alt}>
        <Cat size={58} />
        <Heart size={26} />
        <Sparkles size={22} />
      </div>
    );
  }

  return <img className={className} src={src} alt={alt} width={1024} height={1536} onError={() => setFailed(true)} />;
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("home");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [shareState, setShareState] = useState("結果をシェア");

  const resultKey = useMemo(() => pickResult(answers), [answers]);
  const result = results[resultKey];
  const ResultIcon = result.icon;

  const answerQuestion = (choiceIndex: number) => {
    const nextAnswers = [...answers, choiceIndex];
    setAnswers(nextAnswers);

    if (currentQuestion === questions.length - 1) {
      setScreen("draw");
      return;
    }

    setCurrentQuestion(currentQuestion + 1);
  };

  const restart = () => {
    setAnswers([]);
    setCurrentQuestion(0);
    setShareState("結果をシェア");
    setScreen("home");
  };

  const shareResult = async () => {
    const text = `あの人予報
今日の恋の天気：${result.label}
今日の恋みくじ：${result.luck}
今日のあの人との距離：${result.percent}%
送るなら：「${result.message}」`;

    try {
      await navigator.clipboard.writeText(text);
      setShareState("コピーしました");
    } catch {
      setShareState("スクショしてシェアしてね");
    }
  };

  return (
    <main className="app-shell">
      <div className="kawaii-app">
        <div className="sparkle-field" aria-hidden="true" />

        <AnimatePresence mode="wait">
          {screen === "home" && (
            <motion.section
              key="home"
              className="screen home-screen"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
            >
              <div className="mini-bubble">
                <Cat size={24} />
                <span>今日の恋、どうなる？</span>
              </div>

              <header className="hero-header">
                <p className="tagline">夏の恋、応援中</p>
                <h1>あの人予報</h1>
                <h2>今日、あの人は私を好きになる？</h2>
                <div className="pill-row">
                  <span>返事が遅いのは脈なし？</span>
                  <span>ふたりの距離を恋の天気でチェック</span>
                </div>
              </header>

              <div className="hero-visual">
                <KawaiiImage
                  src="/illustrations/hero-girl-cat.png"
                  alt="恋する女の子と猫の夏恋イラスト"
                  className="hero-image"
                />
                <div className="wind-chime" aria-hidden="true">
                  <span />
                  <b>夏の恋</b>
                </div>
              </div>

              <section className="message-example" aria-label="今日のメッセージ例">
                <div className="message-label">
                  <Mail size={24} />
                  今日のメッセージ例
                </div>
                <p>
                  今日も暑かったね。
                  <br />
                  無理しないで、ちゃんと水分とってね
                </p>
                <div className="mini-sticker">
                  <Heart size={26} />
                </div>
              </section>

              <button className="primary-action" onClick={() => setScreen("quiz")}>
                <Sparkles size={24} />
                今日の恋予報を見る
              </button>

              <div className="feature-grid">
                {features.map((feature) => {
                  const FeatureIcon = feature.icon;
                  return (
                    <article className="feature-card" key={feature.title}>
                      <FeatureIcon size={32} />
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </article>
                  );
                })}
              </div>

              <aside className="cat-banner">
                <Cat size={38} />
                <p>
                  夏の恋は、今がいちばん動きやすいよ〜！
                  <br />
                  勇気を出したあなたを、ねこ予報士が応援するにゃ。
                </p>
              </aside>

              <p className="disclaimer">
                これは恋愛を楽しむためのエンタメ診断です。
                <Link href="/disclaimer">詳しく見る</Link>
              </p>
            </motion.section>
          )}

          {screen === "quiz" && (
            <motion.section
              key="quiz"
              className="screen quiz-screen"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
            >
              <div className="quiz-top">
                <span>
                  Q{currentQuestion + 1} / {questions.length}
                </span>
                <b>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</b>
              </div>
              <div className="progress-track" aria-hidden="true">
                <span style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }} />
              </div>
              <div className="quiz-card">
                <p className="quiz-kicker">ねこ予報士からの質問</p>
                <h2>{questions[currentQuestion].question}</h2>
                <div className="choice-list">
                  {questions[currentQuestion].choices.map((choice, index) => (
                    <button className="choice-card" key={choice.label} onClick={() => answerQuestion(index)}>
                      <Heart size={18} />
                      {choice.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {screen === "draw" && (
            <motion.section
              key="draw"
              className="screen draw-screen"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
            >
              <p className="tagline">恋みくじを引いています</p>
              <div className="torii" aria-hidden="true">
                <span />
                <span />
              </div>
              <motion.div
                className="fortune-slip"
                initial={{ y: -90, rotate: -8, opacity: 0 }}
                animate={{ y: 0, rotate: 2, opacity: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 12 }}
              >
                <Star size={22} />
                <b>{result.luck}</b>
                <strong>{result.label}</strong>
              </motion.div>
              <div className="draw-copy">
                <h2>今日の恋みくじが出ました</h2>
                <p>ねこ予報士が、あの人との空気をそっと読みました。</p>
              </div>
              <button className="primary-action" onClick={() => setScreen("result")}>
                結果を開く
              </button>
            </motion.section>
          )}

          {screen === "result" && (
            <motion.section
              key="result"
              className="screen result-screen"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
            >
              <header className="result-header">
                <p>あの人予報</p>
                <h2>恋の行方、そっとお届けします</h2>
                <span>想い、届きますように</span>
              </header>

              <article className={`result-card ${result.className}`}>
                <div className="result-weather">
                  <div>
                    <p>今日の恋の天気</p>
                    <h3>{result.label}</h3>
                  </div>
                  <div className="weather-icon">
                    <ResultIcon size={42} />
                  </div>
                </div>

                <div className="omikuji-row">
                  <div className="cat-fallback">
                    <Cat size={34} />
                  </div>
                  <div>
                    <span>恋みくじ</span>
                    <strong>{result.luck}</strong>
                    <p>{result.charm}</p>
                  </div>
                </div>

                <p className="result-subtitle">{result.subtitle}</p>

                <div className="distance-meter">
                  <div>
                    <span>今日のあの人との距離</span>
                    <strong>{result.percent}%</strong>
                  </div>
                  <div className="meter-track" aria-hidden="true">
                    <span style={{ width: `${result.percent}%` }} />
                  </div>
                </div>

                <div className="result-block">
                  <h4>今日の空気</h4>
                  <p>{result.air}</p>
                </div>
                <div className="result-block">
                  <h4>今日のアドバイス</h4>
                  <p>{result.advice}</p>
                </div>
                <div className="send-message">
                  <span>送るなら この言葉</span>
                  <p>{result.message}</p>
                </div>
              </article>

              <div className="result-actions">
                <button onClick={restart}>もう一度診断する</button>
                <button onClick={shareResult}>
                  <Share2 size={18} />
                  {shareState}
                </button>
              </div>

              <p className="tomorrow">明日の恋の天気もお楽しみに...</p>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
