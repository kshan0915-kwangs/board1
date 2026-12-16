import { describe, expect, it } from "vitest";
import { validatePost } from "./validate";

// 약속: 빈 글은 안 남겨진다.
// 이름이나 한마디가 비어 있으면(띄어쓰기·줄바꿈·눈에 안 보이는 글자만 있어도) 오류 안내가 나오고 저장되지 않는다.
// validatePost 가 오류를 하나라도 돌려주면 쓰기 칸은 저장 요청을 보내지 않는다 (ComposeForm.tsx).

const OK_NAME = "엄마";
const OK_MESSAGE = "저녁 같이 먹자";

describe("약속: 빈 글은 안 남겨진다", () => {
  it("이름과 한마디가 다 있으면 통과한다 (오류 없음)", () => {
    expect(validatePost(OK_NAME, OK_MESSAGE)).toEqual({});
  });

  it("한마디가 완전히 비어 있으면 막는다", () => {
    expect(validatePost(OK_NAME, "").message).toBeDefined();
  });

  it("이름이 완전히 비어 있으면 막는다", () => {
    expect(validatePost("", OK_MESSAGE).name).toBeDefined();
  });

  it("띄어쓰기만 있으면 빈 글로 보고 막는다", () => {
    expect(validatePost("   ", OK_MESSAGE).name).toBeDefined();
    expect(validatePost(OK_NAME, "     ").message).toBeDefined();
  });

  it("줄바꿈·탭만 있으면 빈 글로 보고 막는다", () => {
    expect(validatePost(OK_NAME, "\n\n\t\n").message).toBeDefined();
  });

  it("한글 전각 띄어쓰기(　)만 있으면 막는다", () => {
    expect(validatePost(OK_NAME, "　　").message).toBeDefined();
  });

  it("눈에 안 보이는 글자(폭 없는 공백)만 있으면 막는다", () => {
    // 복사·붙여 넣기로 들어오기 쉬운 글자. 화면에는 아무것도 안 보이는데 글자 수는 1 이상이다.
    expect(validatePost(OK_NAME, "​​").message).toBeDefined();
    expect(validatePost("​", OK_MESSAGE).name).toBeDefined();
  });

  it("앞뒤 공백이 있어도 글자가 있으면 통과한다", () => {
    expect(validatePost("  아빠  ", "  오늘 일찍 와요  ")).toEqual({});
  });
});
