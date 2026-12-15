import styles from "./Toast.module.css";

// 실패 알림. 화면 읽기 프로그램도 바로 읽도록 role="alert".
export default function Toast({ message }: { message: string | null }) {
  return (
    <div className={styles.slot} role="alert" aria-live="assertive">
      {message && <p className={styles.toast}>{message}</p>}
    </div>
  );
}
