import styles from "./Header.module.css";
import Logo from "./Logo";
import Clock from "./Clock";

// 윗줄: 글자 로고 + 바로 아래 시계. 첫 화면의 주인공은 "가장 최근 한마디" (Board 안 Latest)
export default function Header() {
  return (
    <header className={styles.header}>
      <Logo />
      <Clock />
    </header>
  );
}
