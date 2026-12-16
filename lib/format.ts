// 한국 시간으로 "12월 15일 오후 3:20" 처럼 보여 준다 (SPEC.md 5번).
const formatter = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Seoul",
});

export function formatTime(iso: string): string {
  return formatter.format(new Date(iso));
}

// 오른쪽 위 시계: 한국 시간으로 "2026년 12월 16일 (수) 14:05:09"
const clockParts = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
  timeZone: "Asia/Seoul",
});

export function formatClock(date: Date): string {
  const p: Record<string, string> = {};
  for (const { type, value } of clockParts.formatToParts(date)) p[type] = value;
  return `${p.year}년 ${p.month}월 ${p.day}일 (${p.weekday}) ${p.hour}:${p.minute}:${p.second}`;
}

// 스쿱에 넣을 이름 첫 글자 (이모지도 한 글자로 센다)
export function firstChar(name: string): string {
  return Array.from(name.trim())[0] ?? "?";
}
