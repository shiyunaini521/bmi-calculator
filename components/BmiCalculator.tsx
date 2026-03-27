"use client";

import { useState } from "react";
import Image from "next/image";

type BmiCategory = "thin" | "normal" | "overweight" | "obese";

interface BmiInfo {
  color: string;
  tailwindColor: string;
  label: string;
  cta: string;
}

const BMI_INFO: Record<BmiCategory, BmiInfo> = {
  thin: {
    color: "#74d7ff",
    tailwindColor: "text-[#74d7ff]",
    label: "🔵 偏瘦",
    cta: "你目前偏瘦，重点是增肌塑形、补充营养。健康的好身材是吃出来的！",
  },
  normal: {
    color: "#7effa3",
    tailwindColor: "text-[#7effa3]",
    label: "🟢 正常",
    cta: "恭喜你，体重在健康范围！想要更紧致、更有线条感？21天减脂塑形营帮你升级！",
  },
  overweight: {
    color: "#ffe97e",
    tailwindColor: "text-[#ffe97e]",
    label: "🟡 超重",
    cta: "已进入超重区间，别担心！三胎宝妈诗韵产后3个月轻松减回来，方法对了，你也可以！",
  },
  obese: {
    color: "#ff7eb3",
    tailwindColor: "text-[#ff7eb3]",
    label: "🔴 肥胖",
    cta: "体重需要系统干预，0节食、0药物的科学方案比你想象中有效。迈出第一步，扫码找我！",
  },
};

const CATEGORIES = [
  { key: "thin" as BmiCategory, dot: "#74d7ff", name: "偏瘦", range: "＜ 18.5", advice: "增重补营养" },
  { key: "normal" as BmiCategory, dot: "#7effa3", name: "正常", range: "18.5 – 23.9", advice: "保持健康习惯" },
  { key: "overweight" as BmiCategory, dot: "#ffe97e", name: "超重", range: "24 – 27.9", advice: "控制饮食+运动" },
  { key: "obese" as BmiCategory, dot: "#ff7eb3", name: "肥胖", range: "≥ 28", advice: "系统减脂干预" },
];

function getCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) return "thin";
  if (bmi < 24) return "normal";
  if (bmi < 28) return "overweight";
  return "obese";
}

function bmiToPercent(bmi: number): number {
  return Math.min(Math.max(((bmi - 14) / (36 - 14)) * 100, 2), 98);
}

export default function BmiCalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState<{ bmi: number; category: BmiCategory } | null>(null);
  const [error, setError] = useState("");

  const calculate = () => {
    const h = parseFloat(height);
    const w = parseFloat(weight);
    if (!h || !w || h < 50 || h > 250 || w < 10 || w > 500) {
      setError("请输入合理的身高（cm）和体重（kg）");
      return;
    }
    setError("");
    const bmi = w / Math.pow(h / 100, 2);
    setResult({ bmi, category: getCategory(bmi) });
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") calculate();
  };

  const info = result ? BMI_INFO[result.category] : null;

  return (
    <div className="flex flex-col items-center px-4 py-8 pb-16 relative z-10">
      {/* Stars bg */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            radial-gradient(1px 1px at 20% 30%, rgba(255,182,255,.6) 0%, transparent 100%),
            radial-gradient(1px 1px at 60% 15%, rgba(200,180,255,.5) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 80% 50%, rgba(255,200,255,.4) 0%, transparent 100%),
            radial-gradient(1.5px 1.5px at 40% 70%, rgba(180,200,255,.5) 0%, transparent 100%),
            radial-gradient(1px 1px at 10% 80%, rgba(255,180,220,.4) 0%, transparent 100%),
            radial-gradient(1px 1px at 90% 90%, rgba(200,220,255,.3) 0%, transparent 100%)
          `,
        }}
      />

      {/* Header */}
      <div className="text-center mb-7 relative z-10">
        <p className="text-xs tracking-[3px] text-purple-300 mb-2 uppercase">✦ 诗韵享瘦 ✦</p>
        <h1
          className="text-2xl font-bold text-white"
          style={{ textShadow: "0 0 20px rgba(220,120,255,.8)" }}
        >
          BMI 体重指数计算
        </h1>
        <p className="text-xs text-purple-400 mt-1 tracking-widest">
          中国成人标准 · 科学评估你的体重状态
        </p>
      </div>

      {/* Main Card */}
      <div className="glass-card rounded-3xl p-7 w-full max-w-md relative z-10">
        {/* Height */}
        <div className="mb-4">
          <label className="block text-xs text-purple-300 mb-2 tracking-widest">身　高</label>
          <div
            className="flex items-center rounded-2xl overflow-hidden transition-all"
            style={{
              background: "rgba(255,255,255,.06)",
              border: "1.5px solid rgba(220,150,255,.3)",
            }}
          >
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              onKeyDown={handleKey}
              placeholder="160"
              className="flex-1 bg-transparent outline-none px-4 py-3 text-2xl font-bold text-white placeholder:text-white/20"
            />
            <span className="pr-4 text-sm text-purple-400/60">cm</span>
          </div>
        </div>

        {/* Weight */}
        <div className="mb-5">
          <label className="block text-xs text-purple-300 mb-2 tracking-widest">体　重</label>
          <div
            className="flex items-center rounded-2xl overflow-hidden transition-all"
            style={{
              background: "rgba(255,255,255,.06)",
              border: "1.5px solid rgba(220,150,255,.3)",
            }}
          >
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              onKeyDown={handleKey}
              placeholder="55"
              className="flex-1 bg-transparent outline-none px-4 py-3 text-2xl font-bold text-white placeholder:text-white/20"
            />
            <span className="pr-4 text-sm text-purple-400/60">kg</span>
          </div>
        </div>

        {error && <p className="text-pink-400 text-xs mb-3 text-center">{error}</p>}

        <button
          onClick={calculate}
          className="glow-btn w-full py-4 rounded-2xl text-white font-bold text-base tracking-[3px]"
          style={{ background: "linear-gradient(90deg, #d45cff, #8b5cf6)" }}
        >
          立 即 计 算 →
        </button>

        {/* Result */}
        {result && info && (
          <div className="mt-8 text-center">
            {/* BMI Number */}
            <div
              className="bmi-value text-7xl font-extrabold leading-none mb-2"
              style={{ color: info.color }}
            >
              {result.bmi.toFixed(1)}
            </div>
            <div
              className="text-lg font-semibold tracking-[3px] mb-6"
              style={{ color: info.color }}
            >
              {info.label}
            </div>

            {/* Progress Bar */}
            <div className="relative h-3 rounded-full progress-gradient mb-2 shadow-lg">
              <div
                className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full border-[3px] transition-all duration-500"
                style={{
                  left: `${bmiToPercent(result.bmi)}%`,
                  transform: "translate(-50%, -50%)",
                  borderColor: "#d45cff",
                  boxShadow: "0 0 10px rgba(212,92,255,.8)",
                }}
              />
            </div>
            <div className="flex justify-between text-[11px] text-purple-400/60 mb-6">
              <span>偏瘦</span><span>正常</span><span>超重</span><span>肥胖</span>
            </div>

            {/* Table */}
            <div className="rounded-2xl overflow-hidden mb-6" style={{ border: "1px solid rgba(255,255,255,.06)" }}>
              <div
                className="grid grid-cols-3 text-xs font-semibold text-purple-300 px-3 py-2"
                style={{ background: "rgba(180,100,255,.15)" }}
              >
                <span>分类</span><span>BMI 范围</span><span>建议</span>
              </div>
              {CATEGORIES.map((cat) => (
                <div
                  key={cat.key}
                  className={`grid grid-cols-3 text-xs px-3 py-2 transition-colors ${
                    result.category === cat.key
                      ? "font-bold"
                      : "text-white/60"
                  }`}
                  style={{
                    background:
                      result.category === cat.key
                        ? "rgba(212,92,255,.15)"
                        : "transparent",
                    color:
                      result.category === cat.key ? "#f0a8ff" : undefined,
                    borderTop: "1px solid rgba(255,255,255,.06)",
                  }}
                >
                  <span className="flex items-center gap-1">
                    <span
                      className="inline-block w-2 h-2 rounded-full"
                      style={{ background: cat.dot, boxShadow: `0 0 6px ${cat.dot}` }}
                    />
                    {cat.name}
                  </span>
                  <span>{cat.range}</span>
                  <span>{cat.advice}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div
              className="rounded-2xl p-4 text-left text-sm text-purple-100/80 leading-relaxed"
              style={{
                background: "rgba(255,180,255,.07)",
                border: "1px solid rgba(220,130,255,.25)",
              }}
            >
              <span className="font-bold text-purple-300">💬 诗韵说：</span>
              {info.cta}

              <div
                className="flex items-center gap-4 mt-4 p-3 rounded-xl"
                style={{ background: "rgba(255,255,255,.05)" }}
              >
                <Image
                  src="/qrcode.jpg"
                  alt="扫码加诗韵微信"
                  width={70}
                  height={70}
                  className="rounded-lg flex-shrink-0"
                  style={{ border: "2px solid rgba(220,130,255,.4)" }}
                />
                <div className="text-xs text-purple-300/80 leading-relaxed">
                  <p className="font-bold text-purple-200 text-sm mb-1">📲 扫码加诗韵微信</p>
                  <p>三胎宝妈亲身验证</p>
                  <p>0节食 · 0药物 · 0反弹</p>
                  <p className="text-purple-300 font-semibold mt-1">21天减脂营等你来 →</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Reference Cards */}
      <div className="w-full max-w-md mt-6 relative z-10">
        <p className="text-center text-xs text-purple-400/70 tracking-[2px] mb-3">— 中国成人 BMI 标准参照 —</p>
        <div className="grid grid-cols-4 gap-2">
          {[
            { icon: "🔵", cat: "偏瘦", range: "＜ 18.5" },
            { icon: "🟢", cat: "正常", range: "18.5–23.9" },
            { icon: "🟡", cat: "超重", range: "24–27.9" },
            { icon: "🔴", cat: "肥胖", range: "≥ 28" },
          ].map((item) => (
            <div
              key={item.cat}
              className="rounded-2xl py-3 px-2 text-center"
              style={{
                background: "rgba(255,255,255,.06)",
                border: "1px solid rgba(220,150,255,.15)",
              }}
            >
              <div className="text-xl mb-1">{item.icon}</div>
              <div className="text-xs font-bold text-purple-100">{item.cat}</div>
              <div className="text-[10px] text-purple-400/60 mt-1">{item.range}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <p className="mt-8 text-[11px] text-purple-400/40 text-center leading-loose relative z-10">
        BMI = 体重(kg) ÷ 身高²(m²) · 数据基于中国卫生部标准
        <br />
        © 诗韵享瘦 · 三胎宝妈产后轻松恢复身材
      </p>
    </div>
  );
}
