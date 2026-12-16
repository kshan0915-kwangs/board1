"use client";

import { useRef, useState, type FormEvent } from "react";
import { isMyComment } from "@/lib/comments";
import { formatTime } from "@/lib/format";
import { COMMENT_MAX, NAME_MAX } from "@/lib/limits";
import type { Comment } from "@/lib/types";
import { validateComment, type FieldErrors } from "@/lib/validate";
import styles from "./Comments.module.css";

export type CommentHandlers = {
  onAdd: (postId: string, name: string, message: string) => Promise<boolean>;
  onEdit: (id: string, message: string) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
};

type Props = CommentHandlers & {
  postId: string;
  comments: Comment[];
  failed: boolean; // 댓글 불러오기 실패
};

// 한마디 카드 안의 댓글 목록 + [댓글 달기]. 내가 쓴 댓글에만 [고치기] [지우기].
export default function Comments({ postId, comments, failed, onAdd, onEdit, onDelete }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.comments}>
      {failed && <p className={styles.muted}>댓글을 불러오지 못했어요.</p>}

      {comments.length > 0 && (
        <ul className={styles.list} aria-label="댓글">
          {comments.map((c) => (
            <CommentItem key={c.id} comment={c} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </ul>
      )}

      {open ? (
        <AddForm postId={postId} onAdd={onAdd} onClose={() => setOpen(false)} />
      ) : (
        <button type="button" className={styles.textButton} onClick={() => setOpen(true)}>
          + 댓글 달기{comments.length > 0 ? ` (${comments.length})` : ""}
        </button>
      )}
    </div>
  );
}

function CommentItem({
  comment,
  onEdit,
  onDelete,
}: {
  comment: Comment;
  onEdit: CommentHandlers["onEdit"];
  onDelete: CommentHandlers["onDelete"];
}) {
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false); // 빠르게 두 번 눌러도 한 번만
  const mine = isMyComment(comment.id);

  async function remove() {
    if (busyRef.current || !window.confirm("이 댓글을 지울까요?")) return;
    busyRef.current = true;
    setBusy(true);
    const ok = await onDelete(comment.id);
    // 지워지면 이 줄은 화면에서 사라진다. 실패했을 때만 버튼을 다시 푼다
    if (!ok) {
      busyRef.current = false;
      setBusy(false);
    }
  }

  return (
    <li className={styles.item}>
      <div className={styles.itemMeta}>
        <span className={styles.itemName}>{comment.name}</span>
        <time className={styles.time} dateTime={comment.created_at}>
          {formatTime(comment.created_at)}
        </time>
        {comment.updated_at && (
          <span className={styles.time} title={`고친 시각: ${formatTime(comment.updated_at)}`}>
            (수정됨)
          </span>
        )}
      </div>

      {editing ? (
        <EditForm comment={comment} onEdit={onEdit} onClose={() => setEditing(false)} />
      ) : (
        <>
          <p className={styles.itemText}>{comment.message}</p>
          {mine && (
            <div className={styles.actions}>
              <button
                type="button"
                className={styles.textButton}
                onClick={() => setEditing(true)}
                disabled={busy}
              >
                고치기
              </button>
              <button
                type="button"
                className={styles.textButton}
                onClick={remove}
                disabled={busy}
                aria-busy={busy}
              >
                {busy ? "지우는 중…" : "지우기"}
              </button>
            </div>
          )}
        </>
      )}
    </li>
  );
}

// 댓글 달기 칸
function AddForm({
  postId,
  onAdd,
  onClose,
}: {
  postId: string;
  onAdd: CommentHandlers["onAdd"];
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const sendingRef = useRef(false);
  const ids = { name: `cname-${postId}`, message: `cmsg-${postId}` };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (sendingRef.current) return;
    const found = validateComment(name, message);
    setErrors(found);
    if (found.name || found.message) return;
    sendingRef.current = true;
    setSending(true);
    const ok = await onAdd(postId, name.trim(), message.trim());
    sendingRef.current = false;
    setSending(false);
    if (ok) {
      setMessage(""); // 이름은 남겨 둔다 (같은 사람이 이어서 달기 쉽게)
      onClose();
    }
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <div className={styles.row}>
        <input
          className={styles.field}
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={NAME_MAX}
          placeholder="이름"
          aria-label="댓글 이름"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? `${ids.name}-hint` : undefined}
          disabled={sending}
        />
        <input
          className={`${styles.field} ${styles.grow}`}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={COMMENT_MAX}
          placeholder={`댓글 (${COMMENT_MAX}자까지)`}
          aria-label="댓글"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${ids.message}-hint` : undefined}
          disabled={sending}
          autoFocus
        />
      </div>
      <Hints errors={errors} ids={ids} />
      <div className={styles.actions}>
        <button type="submit" className={styles.smallButton} disabled={sending} aria-busy={sending}>
          {sending ? "다는 중…" : "달기"}
        </button>
        <button type="button" className={styles.textButton} onClick={onClose} disabled={sending}>
          닫기
        </button>
      </div>
    </form>
  );
}

// 댓글 고치기 칸 (댓글 내용만 고친다)
function EditForm({
  comment,
  onEdit,
  onClose,
}: {
  comment: Comment;
  onEdit: CommentHandlers["onEdit"];
  onClose: () => void;
}) {
  const [message, setMessage] = useState(comment.message);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [saving, setSaving] = useState(false);
  const savingRef = useRef(false);
  const ids = { name: `ename-${comment.id}`, message: `emsg-${comment.id}` };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (savingRef.current) return;
    const found = validateComment(comment.name, message);
    setErrors({ message: found.message });
    if (found.message) return;
    if (message.trim() === comment.message) return onClose(); // 바뀐 게 없으면 그냥 닫기
    savingRef.current = true;
    setSaving(true);
    const ok = await onEdit(comment.id, message.trim());
    savingRef.current = false;
    setSaving(false);
    if (ok) onClose();
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <input
        className={`${styles.field} ${styles.grow}`}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={COMMENT_MAX}
        aria-label="댓글 고치기"
        aria-invalid={!!errors.message}
        aria-describedby={errors.message ? `${ids.message}-hint` : undefined}
        disabled={saving}
        autoFocus
      />
      <Hints errors={errors} ids={ids} />
      <div className={styles.actions}>
        <button type="submit" className={styles.smallButton} disabled={saving} aria-busy={saving}>
          {saving ? "저장하는 중…" : "저장"}
        </button>
        <button type="button" className={styles.textButton} onClick={onClose} disabled={saving}>
          취소
        </button>
      </div>
    </form>
  );
}

function Hints({ errors, ids }: { errors: FieldErrors; ids: { name: string; message: string } }) {
  if (!errors.name && !errors.message) return null;
  return (
    <div className={styles.hints}>
      {errors.name && (
        <p id={`${ids.name}-hint`} className={styles.hint}>
          {errors.name}
        </p>
      )}
      {errors.message && (
        <p id={`${ids.message}-hint`} className={styles.hint}>
          {errors.message}
        </p>
      )}
    </div>
  );
}
