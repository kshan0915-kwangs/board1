import { firstChar, formatTime } from "@/lib/format";
import type { Post } from "@/lib/types";
import styles from "./PostList.module.css";

type Props = {
  posts: Post[];
  loading: boolean;
  // 불러오기에 실패했으면 "글이 없다" 고 말하지 않는다 (실패 알림은 Toast 가 띄움)
  failed: boolean;
};

export default function PostList({ posts, loading, failed }: Props) {
  return (
    <section aria-labelledby="list-title" aria-busy={loading}>
      <h2 id="list-title" className={styles.heading}>
        최근 한마디
      </h2>

      {loading ? (
        <p className={styles.loading}>한마디를 퍼 오는 중… 🥄</p>
      ) : posts.length === 0 && failed ? null : posts.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            🍦
          </span>
          아직 한마디가 없어요. 첫 마디를 남겨 주세요!
        </div>
      ) : (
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
      )}
    </section>
  );
}
