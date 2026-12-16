// "내가 쓴 댓글" 을 이 브라우저가 기억하는 곳 (SPEC.md 5-3).
// 댓글을 달 때 댓글마다 새 비밀 표(무작위 64자)를 만들어 이 브라우저 저장소에 { 댓글 id: 비밀 표 } 로 둔다.
// Supabase 에는 비밀 표를 알아볼 수 없게 바꾼 값(SHA-256 해시)만 저장된다.
// 고치기·지우기 때 이 비밀 표를 함께 보내고, Supabase 함수가 맞는지 확인한다.

const STORAGE_KEY = "hanmadi:comment-keys";

// 무작위 32바이트 → 16진수 64자. 오래된 브라우저에도 있는 getRandomValues 를 쓴다.
export function newToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

export type KeyStore = {
  get(id: string): string | null;
  isMine(id: string): boolean;
  save(id: string, token: string): void;
  remove(id: string): void;
};

// 저장소를 못 쓰는 브라우저(사생활 보호 모드 등)에서도 오류 없이 "내 댓글 없음" 으로 동작한다.
export function createKeyStore(storage: Storage | null): KeyStore {
  function read(): Record<string, string> {
    try {
      const raw = storage?.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? (parsed as Record<string, string>) : {};
    } catch {
      return {};
    }
  }
  function write(map: Record<string, string>) {
    try {
      storage?.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch {
      // 저장소가 막혀 있으면 기억하지 못한다 (그 댓글은 고치기·지우기 버튼이 안 보임)
    }
  }
  return {
    get: (id) => read()[id] ?? null,
    isMine: (id) => typeof read()[id] === "string",
    save(id, token) {
      write({ ...read(), [id]: token });
    },
    remove(id) {
      const map = read();
      delete map[id];
      write(map);
    },
  };
}

// 화면에서 쓰는 기본 저장소 (브라우저의 localStorage)
export function browserKeyStore(): KeyStore {
  let storage: Storage | null = null;
  try {
    storage = typeof window !== "undefined" ? window.localStorage : null;
  } catch {
    storage = null;
  }
  return createKeyStore(storage);
}
