"use client";

import { useState } from "react";
import styles from "./Logo.module.css";

// 글자 로고. 이스터 에그: 마우스를 올리거나 누르면 호박이 튀어나온다.
// 누르면 켜짐/꺼짐이 바뀌어서, 마우스가 없는 휴대폰에서도 볼 수 있다.
export default function Logo() {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      className={`${styles.logo} ${open ? styles.open : ""}`}
      aria-pressed={open}
      onClick={() => setOpen((v) => !v)}
    >
      우리집 한마디
      <span className={styles.pumpkin} aria-hidden="true">
        🎃
      </span>
    </button>
  );
}
