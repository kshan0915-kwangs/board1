"use client";

import { useState, type FormEvent } from "react";
import { MESSAGE_MAX, NAME_MAX } from "@/lib/limits";
import styles from "./ComposeForm.module.css";

type Props = {
  // 저장에 성공하면 true. 성공했을 때만 입력칸을 비운다.
  onSubmit: (name: string, message: string) => Promise<boolean>;
};

export default function ComposeForm({ onSubmit }: Props) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const ok = await onSubmit(name, message);
    if (ok) {
      setName("");
      setMessage("");
    }
  }

  return (
    <form className={styles.compose} aria-label="한마디 남기기" onSubmit={handleSubmit}>
      <h2 className={styles.heading}>한마디 남기기</h2>

      <label className={styles.label} htmlFor="name">
        이름
      </label>
      <input
        id="name"
        className={styles.field}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="예) 엄마, 민준, 옆집 이모"
        maxLength={NAME_MAX}
        autoComplete="off"
      />

      <label className={styles.label} htmlFor="message">
        한마디
      </label>
      <textarea
        id="message"
        className={`${styles.field} ${styles.textarea}`}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="오늘 하고 싶은 말을 적어 주세요"
        maxLength={MESSAGE_MAX}
      />

      <div className={styles.row}>
        <span className={styles.count}>
          {message.length} / {MESSAGE_MAX}
        </span>
        <button type="submit" className={styles.button}>
          남기기!
        </button>
      </div>
    </form>
  );
}
