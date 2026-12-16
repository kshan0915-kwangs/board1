import { describe, expect, it } from "vitest";
import { createKeyStore, newToken } from "./commentKeys";
import { validateComment } from "./validate";

// 약속 1: 빈 댓글·너무 긴 댓글은 안 달린다 (이름 1~20자, 댓글 1~100자).
describe("약속: 빈 댓글·너무 긴 댓글은 안 달린다", () => {
  it("이름과 댓글이 있으면 통과", () => {
    expect(validateComment("아빠", "나도 좋아!")).toEqual({});
  });

  it("댓글이 비었거나 띄어쓰기·안 보이는 글자만 있으면 막는다", () => {
    expect(validateComment("아빠", "").message).toBeDefined();
    expect(validateComment("아빠", "   \n").message).toBeDefined();
    expect(validateComment("아빠", "​").message).toBeDefined();
  });

  it("이름이 비면 막는다", () => {
    expect(validateComment(" ", "좋아요").name).toBeDefined();
  });

  it("댓글은 100자까지, 101자는 막는다", () => {
    expect(validateComment("아빠", "가".repeat(100))).toEqual({});
    expect(validateComment("아빠", "가".repeat(101)).message).toBeDefined();
  });

  it("이름은 20자까지, 21자는 막는다", () => {
    expect(validateComment("가".repeat(20), "좋아요")).toEqual({});
    expect(validateComment("가".repeat(21), "좋아요").name).toBeDefined();
  });
});

// 약속 2: 내가 쓴 댓글만 내 브라우저가 알아본다 (고치기·지우기 버튼은 그 댓글에만).
function fakeStorage(): Storage {
  const data = new Map<string, string>();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => void data.set(k, String(v)),
    removeItem: (k) => void data.delete(k),
    clear: () => data.clear(),
    key: (i) => [...data.keys()][i] ?? null,
    get length() {
      return data.size;
    },
  };
}

describe("약속: 내가 쓴 댓글만 고치고 지울 수 있다", () => {
  it("비밀 표는 길고(64자) 매번 다르다", () => {
    const a = newToken();
    const b = newToken();
    expect(a).toMatch(/^[0-9a-f]{64}$/);
    expect(a).not.toBe(b);
  });

  it("내가 단 댓글은 '내 것' 으로, 남의 댓글은 아닌 것으로 본다", () => {
    const store = createKeyStore(fakeStorage());
    store.save("c-mine", "t".repeat(64));
    expect(store.isMine("c-mine")).toBe(true);
    expect(store.isMine("c-other")).toBe(false);
    expect(store.get("c-mine")).toBe("t".repeat(64));
  });

  it("새로고침해도(같은 브라우저 저장소면) 내 댓글을 기억한다", () => {
    const storage = fakeStorage();
    createKeyStore(storage).save("c-mine", "x".repeat(64));
    expect(createKeyStore(storage).isMine("c-mine")).toBe(true);
  });

  it("지운 댓글은 더 이상 내 것으로 기억하지 않는다", () => {
    const store = createKeyStore(fakeStorage());
    store.save("c-mine", "x".repeat(64));
    store.remove("c-mine");
    expect(store.isMine("c-mine")).toBe(false);
  });

  it("브라우저 저장소를 못 쓰면(사생활 보호 모드 등) 오류 없이 '내 것 없음' 으로 본다", () => {
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    } as unknown as Storage;
    const store = createKeyStore(broken);
    expect(() => store.save("c1", "x".repeat(64))).not.toThrow();
    expect(store.isMine("c1")).toBe(false);
  });
});
