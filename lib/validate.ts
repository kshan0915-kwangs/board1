import { MESSAGE_MAX, NAME_MAX } from "./limits";

export type FieldErrors = { name?: string; message?: string };

// SPEC.md 3번: 앞뒤 공백을 뺀 길이로 확인
export function validatePost(name: string, message: string): FieldErrors {
  const errors: FieldErrors = {};
  const n = name.trim().length;
  const m = message.trim().length;
  if (n < 1 || n > NAME_MAX) errors.name = `이름을 1~${NAME_MAX}자로 적어 주세요`;
  if (m < 1 || m > MESSAGE_MAX) errors.message = `한마디를 1~${MESSAGE_MAX}자로 적어 주세요`;
  return errors;
}
