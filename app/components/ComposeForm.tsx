"use client";

import { useRef, useState, type FormEvent } from "react";
import { MESSAGE_MAX, NAME_MAX } from "@/lib/limits";
import { validatePost, type FieldErrors } from "@/lib/validate";
import styles from "./ComposeForm.module.css";

type Props = {
  // 저장에 성공하면 true. 성공했을 때만 입력칸을 비운다.
  onSubmit: (name: string, message: string) => Promise<boolean>;
};

export default function ComposeForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  // 두 번 빨리 눌러도 한 번만 보내도록 즉시 바뀌는 잠금 (state 는 다음 화면 그릴 때 바뀜)
  const sendingRef = useRef(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sendingRef.current) return;
    const found = validatePost(name, message);
    setErrors(found);
    if (found.name || found.message) {
      document.getElementById(found.name ? "name" : "message")?.focus();
      return;
    }
    sendingRef.current = true;
    setSending(true);
    try {
      const ok = await onSubmit(name, message);
      if (ok) {
        setName("");
        setMessage("");
      }
    } finally {
      sendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <form
      id="compose"
      className={styles.compose}
      aria-label="한마디 남기기"
      onSubmit={handleSubmit}
      noValidate
    >
      <h2 className={styles.heading}>
        <span className="serif">한마디</span> 남기기
      </h2>

      <label className={styles.label} htmlFor="name">
        이름
      </label>
      <input
        id="name"
        className={styles.field}
        value={name}
        onChange={(e) => {
          setName(e.target.value);
          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
        }}
        placeholder="예) 엄마, 민준, 옆집 이모"
        maxLength={NAME_MAX}
        autoComplete="off"
        aria-invalid={!!errors.name}
        aria-describedby={errors.name ? "name-hint" : undefined}
      />
      {errors.name && (
        <p id="name-hint" className={styles.hint}>
          {errors.name}
        </p>
      )}

      <label className={styles.label} htmlFor="message">
        한마디
      </label>
      <textarea
        id="message"
        className={`${styles.field} ${styles.textarea}`}
        value={message}
        onChange={(e) => {
          setMessage(e.target.value);
          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
        }}
        placeholder="오늘 하고 싶은 말을 적어 주세요"
        maxLength={MESSAGE_MAX}
        aria-invalid={!!errors.message}
        aria-describedby={errors.message ? "message-hint" : undefined}
      />
      {errors.message && (
        <p id="message-hint" className={styles.hint}>
          {errors.message}
        </p>
      )}

      <div className={styles.row}>
        <span className={styles.count}>
          {message.length} / {MESSAGE_MAX}
        </span>
        <button type="submit" className={styles.button} disabled={sending} aria-busy={sending}>
          {sending ? "남기는 중…" : "남기기 →"}
        </button>
      </div>
    </form>
  );
}
