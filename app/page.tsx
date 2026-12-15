import { FAKE_POSTS } from "@/lib/fake-posts";
import ComposeForm from "./components/ComposeForm";
import Header from "./components/Header";
import PostList from "./components/PostList";
import styles from "./page.module.css";

export default function Home() {
  // 최신순 (SPEC.md 3번 계약과 같은 순서)
  const posts = [...FAKE_POSTS].sort((a, b) => b.created_at.localeCompare(a.created_at));

  return (
    <>
      <Header />
      <main className={styles.main}>
        <ComposeForm />
        <PostList posts={posts} />
      </main>
    </>
  );
}
