"use client";

import { useEffect, useState } from "react";
import { formatClock } from "@/lib/format";
import styles from "./Clock.module.css";

// 오른쪽 위 시계. 1초마다 한국 시간으로 바뀐다.
// 서버에서 만든 화면과 브라우저 시간이 달라 생기는 오류를 막으려고, 브라우저에서 처음 그린 뒤부터 시간을 채운다.
export default function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(new Date());
      // 다음 초가 시작되는 순간에 맞춰 바꾼다 (초가 건너뛰지 않게)
      id = setTimeout(tick, 1000 - (Date.now() % 1000));
    };
    id = setTimeout(tick, 0);
    return () => clearTimeout(id);
  }, []);

  return (
    <time className={styles.clock} dateTime={now?.toISOString()} aria-label="현재 시간">
      {now ? formatClock(now) : " "}
    </time>
  );
}
