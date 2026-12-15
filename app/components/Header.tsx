import styles from "./Header.module.css";

// 시럽이 흘러내리는 물결 모양 (위쪽은 채우기, 아래쪽 가장자리는 초콜릿 선)
const DRIP_FILL =
  "M0 0H1200V14C1160 14 1150 46 1120 46S1085 14 1040 14 980 22 960 34 930 52 900 40 880 14 820 14 760 30 740 50 700 52 690 20 640 14 560 18 540 36 510 56 480 44 470 14 420 14 360 26 340 44 300 54 290 20 240 14 170 16 150 40 110 52 90 16 40 14 0 14Z";
const DRIP_EDGE =
  "M0 14C40 14 90 16 110 52S150 16 170 16 240 14 290 20 300 54 340 44 360 26 420 14 470 14 480 44 510 56 540 36 560 18 640 14 690 20 700 52 740 50 760 30 820 14 880 14 900 40 930 52 960 34 980 22 1040 14 1085 14 1120 46 1160 14 1200 14";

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
        viewBox="0 0 1200 56"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path className={styles.dripFill} d={DRIP_FILL} />
        <path className={styles.dripEdge} d={DRIP_EDGE} vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}
