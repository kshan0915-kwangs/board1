import { formatTime } from "@/lib/format";
import type { Post } from "@/lib/types";
import styles from "./Latest.module.css";

type Props = { post: Post };

// 첫 화면의 주인공: 가장 최근에 남긴 한마디를 큰 세리프 글씨로 (정렬과 상관없이 늘 가장 새 글)
export default function Latest({ post }: Props) {
  return (
    <section className={styles.latest} aria-labelledby="latest-title">
      <h2 id="latest-title" className={styles.label}>
        가장 최근 한마디
      </h2>
      <blockquote className={styles.quote}>
        <p>{post.message}</p>
      </blockquote>
      <p className={styles.by}>
        <span className={styles.name}>{post.name}</span>
        <time className={styles.time} dateTime={post.created_at}>
          {formatTime(post.created_at)}
        </time>
      </p>
    </section>
  );
}
