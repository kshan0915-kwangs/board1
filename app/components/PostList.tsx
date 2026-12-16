import { firstChar, formatTime } from "@/lib/format";
import type { SortKey } from "@/lib/sort";
import type { Comment, Post } from "@/lib/types";
import Comments, { type CommentHandlers } from "./Comments";
import SortToggle from "./SortToggle";
import styles from "./PostList.module.css";

type Props = CommentHandlers & {
  posts: Post[];
  loading: boolean;
  // 불러오기에 실패했으면 "글이 없다" 고 말하지 않는다 (실패 알림은 Toast 가 띄움)
  failed: boolean;
  sortKey: SortKey;
  onSortChange: (key: SortKey) => void;
  commentsByPost: Map<string, Comment[]>;
  commentsFailed: boolean;
};

export default function PostList({
  posts,
  loading,
  failed,
  sortKey,
  onSortChange,
  commentsByPost,
  commentsFailed,
  ...handlers
}: Props) {
  return (
    <section id="posts" className={styles.section} aria-labelledby="list-title" aria-busy={loading}>
      <div className={styles.headerRow}>
        <h2 id="list-title" className={styles.heading}>
          모든 한마디
          {!loading && posts.length > 0 && <span className={styles.count}>{posts.length}개</span>}
        </h2>
        {!loading && posts.length > 0 && <SortToggle value={sortKey} onChange={onSortChange} />}
      </div>

      {loading ? (
        <p className={styles.loading}>한마디를 불러오는 중…</p>
      ) : posts.length === 0 && failed ? null : posts.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon} aria-hidden="true">
            ◌
          </span>
          아직 한마디가 없어요. 첫 마디를 남겨 주세요!
        </div>
      ) : (
        <ul className={styles.posts}>
          {posts.map((post) => (
            <li key={post.id} className={styles.entry}>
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
              <Comments
                postId={post.id}
                comments={commentsByPost.get(post.id) ?? []}
                failed={commentsFailed}
                {...handlers}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
