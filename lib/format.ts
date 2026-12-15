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

// 스쿱에 넣을 이름 첫 글자 (이모지도 한 글자로 센다)
export function firstChar(name: string): string {
  return Array.from(name.trim())[0] ?? "?";
}
