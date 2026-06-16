import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

type Reply = {
  id: number;
  name: string;
  text: string;
  date: number;
  avatar?: string;
};

type Comment = {
  id: number;
  name: string;
  text: string;
  date: number;
  avatar?: string;
  replies: Reply[];
};

const STORAGE_KEY = "angkor-coffee-comments-v1";

function loadComments(): Comment[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveComments(comments: Comment[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
}

function CommentCard({
  comment,
  onReply,
  isReply = false,
}: {
  comment: Comment | Reply;
  onReply: (id: number) => void;
  isReply?: boolean;
}) {
  return (
    <div
      className={`bg-white dark:bg-coffee-800 p-5 rounded-2xl border border-coffee-100 dark:border-coffee-700 shadow-sm hover:shadow-md transition ${
        isReply ? "!bg-coffee-50/50 dark:!bg-coffee-900/50" : ""
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-700 text-coffee-50 inline-flex items-center justify-center font-bold flex-shrink-0 overflow-hidden">
          {comment.avatar ? (
            <img src={comment.avatar} alt="" className="w-full h-full object-cover" />
          ) : (
            comment.name[0]
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-khmer text-coffee-800 dark:text-coffee-100 font-bold text-sm truncate">
              {comment.name}
            </p>
            <span className="text-[10px] text-coffee-400 dark:text-coffee-500 whitespace-nowrap">
              {new Date(comment.date).toLocaleDateString("km-KH", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
          <p className="mt-2 text-coffee-700 dark:text-coffee-300 text-sm font-khmer leading-relaxed">
            {comment.text}
          </p>
          {!isReply && (
            <button
              onClick={() => onReply(comment.id)}
              className="mt-2 text-xs text-gold-600 dark:text-gold-400 hover:text-gold-500 font-bold inline-flex items-center gap-1 transition cursor-pointer"
            >
              <i className="bi bi-reply-fill" />
              <span className="font-khmer">តប</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CommentSection() {
  const { user, isLoggedIn } = useAuth();
  const [comments, setComments] = useState<Comment[]>(() => loadComments());
  const [name, setName] = useState(user?.name ?? "");
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedText = text.trim();
    if (!trimmedName || !trimmedText) return;

    const newComment: Comment = {
      id: Date.now(),
      name: trimmedName,
      text: trimmedText,
      date: Date.now(),
      avatar: user?.avatar || undefined,
      replies: [],
    };

    const updated = [newComment, ...comments];
    setComments(updated);
    saveComments(updated);
    setText("");
  }

  function handleReplySubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedText = replyText.trim();
    const trimmedName = name.trim();
    if (!trimmedName || !trimmedText || replyTo === null) return;

    const reply: Reply = {
      id: Date.now(),
      name: trimmedName,
      text: trimmedText,
      date: Date.now(),
      avatar: user?.avatar || undefined,
    };

    const updated = comments.map((c) =>
      c.id === replyTo ? { ...c, replies: [...c.replies, reply] } : c
    );

    setComments(updated);
    saveComments(updated);
    setReplyText("");
    setReplyTo(null);
  }

  function startReply(id: number) {
    if (!isLoggedIn && !name.trim()) return;
    setReplyTo(id);
  }

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-12">
        <p className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-[0.3em] uppercase">
          <i className="bi bi-chat-fill mr-1" /> ចែករំលែកមតិ <i className="bi bi-chat-fill ml-1" />
        </p>
        <h2 className="font-khmer-display text-3xl sm:text-4xl text-coffee-800 dark:text-coffee-700 mt-3">
          ទុកមតិរបស់អ្នក
        </h2>
        <p className="font-serif-en italic text-coffee-500 dark:text-coffee-400 mt-2">
          Share your thoughts with us
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-coffee-800 rounded-3xl p-6 sm:p-8 border border-coffee-100 dark:border-coffee-700 shadow-sm mb-12"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-coffee-400 to-coffee-700 text-coffee-50 inline-flex items-center justify-center font-bold flex-shrink-0 overflow-hidden">
            {user?.avatar ? (
              <img src={user.avatar} alt="" className="w-full h-full object-cover" />
            ) : (
              name ? name[0] : <i className="bi bi-person-fill text-lg" />
            )}
          </div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="ឈ្មោះរបស់អ្នក / Your name"
            className="flex-1 bg-coffee-50 dark:bg-coffee-900 border border-coffee-200 dark:border-coffee-600 rounded-xl px-4 py-2.5 text-sm text-coffee-800 dark:text-coffee-100 placeholder:text-coffee-400 dark:placeholder:text-coffee-500 outline-none focus:border-gold-400 transition font-khmer"
            required
          />
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="សរសេរមតិរបស់អ្នកនៅទីនេះ… / Write your comment here…"
          rows={4}
          className="w-full bg-coffee-50 dark:bg-coffee-900 border border-coffee-200 dark:border-coffee-600 rounded-xl px-4 py-3 text-sm text-coffee-800 dark:text-coffee-100 placeholder:text-coffee-400 dark:placeholder:text-coffee-500 outline-none focus:border-gold-400 transition resize-none font-khmer"
          required
        />
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-coffee-700 dark:bg-coffee-600 hover:bg-coffee-800 dark:hover:bg-coffee-500 text-coffee-50 font-medium transition shadow inline-flex items-center gap-2 text-sm cursor-pointer"
          >
            <i className="bi bi-send-fill" />
            <span className="font-khmer">ផ្ញើមតិ</span>
          </button>
        </div>
      </form>

      {comments.length === 0 ? (
        <div className="text-center py-12 text-coffee-400 dark:text-coffee-500">
          <i className="bi bi-chat-dots text-5xl block mb-3" />
          <p className="font-khmer">មិនទាន់មានមតិទេ</p>
          <p className="text-xs mt-1 font-serif-en italic">No comments yet. Be the first!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((c) => (
            <div key={c.id}>
              <CommentCard comment={c} onReply={startReply} />

              {/* Reply form */}
              {replyTo === c.id && (
                <form
                  onSubmit={handleReplySubmit}
                  className="ml-12 sm:ml-16 mt-3 p-4 bg-coffee-50 dark:bg-coffee-900 rounded-2xl border border-coffee-100 dark:border-coffee-700"
                >
                  <p className="text-xs font-khmer text-coffee-500 dark:text-coffee-400 mb-3">
                    <i className="bi bi-reply-fill mr-1" />
                    តបទៅ {c.name}
                  </p>
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="សរសេរការតប… / Write your reply…"
                    rows={2}
                    className="w-full bg-white dark:bg-coffee-800 border border-coffee-200 dark:border-coffee-600 rounded-xl px-4 py-2.5 text-sm text-coffee-800 dark:text-coffee-100 placeholder:text-coffee-400 outline-none focus:border-gold-400 transition resize-none font-khmer"
                    autoFocus
                    required
                  />
                  <div className="flex justify-end gap-2 mt-3">
                    <button
                      type="button"
                      onClick={() => { setReplyTo(null); setReplyText(""); }}
                      className="px-4 py-2 rounded-full text-xs text-coffee-500 dark:text-coffee-400 hover:text-coffee-700 dark:hover:text-coffee-200 transition cursor-pointer"
                    >
                      <span className="font-khmer">បោះបង់</span>
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-full bg-gold-500 hover:bg-gold-400 text-coffee-900 font-bold text-xs transition shadow inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <i className="bi bi-send-fill" />
                      <span className="font-khmer">តប</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Replies */}
              {c.replies.length > 0 && (
                <div className="ml-8 sm:ml-12 mt-3 space-y-2.5">
                  {c.replies.map((r) => (
                    <CommentCard key={r.id} comment={r} onReply={() => {}} isReply />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
