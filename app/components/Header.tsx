import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.topbar}>
        <span className={styles.logo}>
          우리집 한마디
          <span className={styles.pumpkin} aria-hidden="true">
            🎃
          </span>
        </span>
        <nav className={styles.navBox} aria-label="바로 가기">
          <a className={styles.navLink} href="#posts">
            목록
          </a>
          <a className={styles.cta} href="#compose">
            남기러 가기
          </a>
        </nav>
      </div>

      <div className={styles.hero}>
        <p className={styles.eyebrow}>가족 · 방문자 게시판</p>
        <h1 className={styles.title}>
          우리 집의 <span className="serif">오늘</span>을
          <br />
          한마디로 남겨 주세요
        </h1>
        <p className={styles.lead}>이름과 짧은 한마디면 충분해요. 가장 최근 글이 맨 위에 보여요.</p>
      </div>
    </header>
  );
}
