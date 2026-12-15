import { SORT_OPTIONS, type SortKey } from "@/lib/sort";
import styles from "./SortToggle.module.css";

type Props = {
  value: SortKey;
  onChange: (key: SortKey) => void;
};

// [최신순] [이름순] 알약 버튼. 고른 버튼은 aria-pressed 로 알린다.
export default function SortToggle({ value, onChange }: Props) {
  return (
    <div className={styles.group} role="group" aria-label="목록 정렬">
      {SORT_OPTIONS.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          className={styles.option}
          aria-pressed={value === key}
          onClick={() => onChange(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
