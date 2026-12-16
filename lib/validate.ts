import { MESSAGE_MAX, NAME_MAX } from "./limits";

export type FieldErrors = { name?: string; message?: string };

// 화면에 보이지 않는 글자: 폭 없는 공백·이음표·단어 이음표·BOM
const INVISIBLE = /[​-‍⁠﻿]/g;

// 띄어쓰기·줄바꿈·안 보이는 글자만 있으면 빈 글
function isBlank(text: string): boolean {
  return text.replace(INVISIBLE, "").trim().length === 0;
}

// SPEC.md 3번: 앞뒤 공백을 뺀 길이로 확인
export function validatePost(name: string, message: string): FieldErrors {
  const errors: FieldErrors = {};
  const n = name.trim().length;
  const m = message.trim().length;
  if (isBlank(name) || n > NAME_MAX) errors.name = `이름을 1~${NAME_MAX}자로 적어 주세요`;
  if (isBlank(message) || m > MESSAGE_MAX) errors.message = `한마디를 1~${MESSAGE_MAX}자로 적어 주세요`;
  return errors;
}
