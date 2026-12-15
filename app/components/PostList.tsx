import { firstChar, formatTime } from "@/lib/format";
import type { Post } from "@/lib/types";
import styles from "./PostList.module.css";

export default function PostList({ posts }: { posts: Post[] }) {
  return (
    <section aria-labelledby="list-title">
      <h2 id="list-title" className={styles.heading}>
        최근 한마디
      </h2>
      <ul className={styles.posts}>
        {posts.map((post) => (
          <li key={post.id} className={styles.card}>
            <span className={styles.scoop} aria-hidden="true">
              {firstChar(post.name)}
            </span>
            <div className={styles.meta}>
              <span className={styles.name}>{post.name}</span>
              <time className={styles.time} dateTime={post.created_at}>
                {formatTime(post.created_at)}
              </time>
            </div>
            <p className={styles.message}>{post.message}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
