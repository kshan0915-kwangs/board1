"use client";

import { useState } from "react";
import { MESSAGE_MAX, NAME_MAX } from "@/lib/limits";
import styles from "./ComposeForm.module.css";

// 쓰기 칸. 묶음 1에서는 모양만 있고 저장하지 않는다 (저장은 묶음 2).
export default function ComposeForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form
      className={styles.compose}
      aria-label="한마디 남기기"
      onSubmit={(e) => e.preventDefault()}
    >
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
