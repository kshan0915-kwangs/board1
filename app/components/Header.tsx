import styles from "./Header.module.css";

// 시럽이 흘러내리는 가장자리 곡선 (왼쪽 → 오른쪽).
// 같은 곡선으로 면(딸기색)과 선(초콜릿)을 그려서 둘이 어긋나지 않게 한다.
const DRIP_EDGE =
  "M0 10 C49 10 39.2 56 70 56 C100.8 56 91 10 140 10 C171.5 10 165.2 24 185 24 C204.8 24 198.5 10 230 10 C282.5 10 272 64 305 64 C338 64 327.5 10 380 10 C411.5 10 405.2 32 425 32 C444.8 32 438.5 10 470 10 C529.5 10 517.6 50 555 50 C592.4 50 580.5 10 640 10 C671.5 10 665.2 22 685 22 C704.8 22 698.5 10 730 10 C789.5 10 777.6 60 815 60 C852.4 60 840.5 10 900 10 C931.5 10 925.2 30 945 30 C964.8 30 958.5 10 990 10 C1063.5 10 1048.8 54 1095 54 C1141.2 54 1126.5 10 1200 10";
const DRIP_FILL = `${DRIP_EDGE}V0H0Z`;

export default function Header() {
  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.title}>
          우리집
          <br />
          한마디 보드 🍦
        </h1>
        <p className={styles.welcome}>오늘 한 스쿱, 마음을 남겨 주세요!</p>
      </header>
      <svg
        className={styles.drip}
        viewBox="0 0 1200 68"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className={styles.dripFill} d={DRIP_FILL} />
        <path className={styles.dripEdge} d={DRIP_EDGE} vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
