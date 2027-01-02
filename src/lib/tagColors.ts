type TagColor = {
  bg: string;
  text: string;
};

const TAG_COLORS: Record<string, TagColor> = {
  // グラフ探索
  BFS: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  DFS: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  多始点BFS: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  tree: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  "Union Find": {
    bg: "linear-gradient(135deg, #0891b2, #0284c7)",
    text: "#fff",
  },
  連結成分: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  弱連結成分: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  有向グラフ: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  閉路検出: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  経路数: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  到達可能性: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  グリッド: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  グラフに置き換える: {
    bg: "linear-gradient(135deg, #0891b2, #0284c7)",
    text: "#fff",
  },
  ゴールから辿る: {
    bg: "linear-gradient(135deg, #0891b2, #0284c7)",
    text: "#fff",
  },
  二部グラフ: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  最大流問題: { bg: "linear-gradient(135deg, #0891b2, #0284c7)", text: "#fff" },
  "Ford-Fulkerson法": {
    bg: "linear-gradient(135deg, #0891b2, #0284c7)",
    text: "#fff",
  },

  // 最短経路
  最短経路: { bg: "linear-gradient(135deg, #1d4ed8, #4338ca)", text: "#fff" },
  重み付きグラフ: {
    bg: "linear-gradient(135deg, #1d4ed8, #4338ca)",
    text: "#fff",
  },
  DAG: { bg: "linear-gradient(135deg, #1d4ed8, #4338ca)", text: "#fff" },
  ダイクストラ法: {
    bg: "linear-gradient(135deg, #1d4ed8, #4338ca)",
    text: "#fff",
  },
  逆向きダイクストラ: {
    bg: "linear-gradient(135deg, #1d4ed8, #4338ca)",
    text: "#fff",
  },
  ベルマンフォード法: {
    bg: "linear-gradient(135deg, #1d4ed8, #4338ca)",
    text: "#fff",
  },
  ワーシャルフロイド法: {
    bg: "linear-gradient(135deg, #1d4ed8, #4338ca)",
    text: "#fff",
  },

  // 全域木
  クラスカル法: {
    bg: "linear-gradient(135deg, #0e7490, #1d4ed8)",
    text: "#fff",
  },
  プリム法: { bg: "linear-gradient(135deg, #0e7490, #1d4ed8)", text: "#fff" },
  全域木: { bg: "linear-gradient(135deg, #0e7490, #1d4ed8)", text: "#fff" },
  最小全域木: { bg: "linear-gradient(135deg, #0e7490, #1d4ed8)", text: "#fff" },

  // DP
  動的計画法: { bg: "linear-gradient(135deg, #4338ca, #7c3aed)", text: "#fff" },
  部分和問題: { bg: "linear-gradient(135deg, #4338ca, #7c3aed)", text: "#fff" },
  ナップサック: {
    bg: "linear-gradient(135deg, #4338ca, #7c3aed)",
    text: "#fff",
  },
  kボナッチ数列: {
    bg: "linear-gradient(135deg, #4338ca, #7c3aed)",
    text: "#fff",
  },

  // 探索系
  二分探索: { bg: "linear-gradient(135deg, #7c3aed, #a21caf)", text: "#fff" },
  lower_bound: {
    bg: "linear-gradient(135deg, #7c3aed, #a21caf)",
    text: "#fff",
  },
  "binary-search": {
    bg: "linear-gradient(135deg, #7c3aed, #a21caf)",
    text: "#fff",
  },
  全探索: { bg: "linear-gradient(135deg, #7c3aed, #a21caf)", text: "#fff" },
  解の二分探索: {
    bg: "linear-gradient(135deg, #7c3aed, #a21caf)",
    text: "#fff",
  },
  区間を絞る: { bg: "linear-gradient(135deg, #7c3aed, #a21caf)", text: "#fff" },

  // 貪欲・実装トリック
  貪欲法: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  simulation: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  シミュレーション: {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },
  "two-pointers": {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },
  尺取り法: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  反転: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  rotate: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  配列スワップ: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  巡回シフト: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  最後の操作を記録: {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },
  imos法: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  累積和: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  階差数列: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  差分更新: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  sorting: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  sort: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  配列インデックス: {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },
  逆引き: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  逆引き配列: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  オフセット管理: {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },
  辞書順比較: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  辞書順: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  "sliding window": {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },
  一方を固定: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  制約に注目: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  中央に寄せる: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  座標圧縮: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  回転: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  配列の比較: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  構築系: { bg: "linear-gradient(135deg, #059669, #0891b2)", text: "#fff" },
  固定長区間のスライド: {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },
  基本アルゴリズム: {
    bg: "linear-gradient(135deg, #059669, #0891b2)",
    text: "#fff",
  },

  // 数学
  math: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  "number-theory": {
    bg: "linear-gradient(135deg, #db2777, #be185d)",
    text: "#fff",
  },
  mod: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  最小公倍数: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  偶奇: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  bit: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  geometry: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  bit全探索: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  ユークリッド距離: {
    bg: "linear-gradient(135deg, #db2777, #be185d)",
    text: "#fff",
  },
  数学: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  順列: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  prev_permutation: {
    bg: "linear-gradient(135deg, #db2777, #be185d)",
    text: "#fff",
  },
  包除原理: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  主客転倒: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  全体から引く: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  場合の数: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  組み合わせ: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  直積: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  確率: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  期待値: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  数え上げ: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  周期性: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  二重bit全探索: {
    bg: "linear-gradient(135deg, #db2777, #be185d)",
    text: "#fff",
  },
  余事象: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },
  式変形: { bg: "linear-gradient(135deg, #db2777, #be185d)", text: "#fff" },

  // 文字列
  文字列: { bg: "linear-gradient(135deg, #c2410c, #b91c1c)", text: "#fff" },
  ローリングハッシュ: {
    bg: "linear-gradient(135deg, #c2410c, #b91c1c)",
    text: "#fff",
  },
  回文: { bg: "linear-gradient(135deg, #c2410c, #b91c1c)", text: "#fff" },
  ランレングス圧縮: {
    bg: "linear-gradient(135deg, #c2410c, #b91c1c)",
    text: "#fff",
  },
  文字の出現回数: {
    bg: "linear-gradient(135deg, #c2410c, #b91c1c)",
    text: "#fff",
  },
  文字の出現位置: {
    bg: "linear-gradient(135deg, #c2410c, #b91c1c)",
    text: "#fff",
  },
  括弧列: { bg: "linear-gradient(135deg, #c2410c, #b91c1c)", text: "#fff" },

  // データ構造
  "segment-tree": {
    bg: "linear-gradient(135deg, #9333ea, #7c3aed)",
    text: "#fff",
  },
  "Segment Tree": {
    bg: "linear-gradient(135deg, #9333ea, #7c3aed)",
    text: "#fff",
  },
  queue: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  HashMap: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  HashSet: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  BTreeMap: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  BTreeSet: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  VecDeque: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  BinaryHeap: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  stack: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  区間クエリ: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },
  区間計算: { bg: "linear-gradient(135deg, #9333ea, #7c3aed)", text: "#fff" },

  // Diff
  茶Diff: { bg: "#804000", text: "#fff" },
  緑Diff: { bg: "#00c000", text: "#000" },
  水Diff: { bg: "#00c0c0", text: "#000" },
};

const DEFAULT_COLOR: TagColor = { bg: "#6b7280", text: "#fff" };

export function getTagColor(tagName: string): TagColor {
  return TAG_COLORS[tagName] ?? DEFAULT_COLOR;
}
