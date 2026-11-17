import type { Post, PostKind } from "@/_data/mock/mock";
import { MegaphoneIcon, PhotoIcon } from "./icons";
import { PostActions } from "./post-actions";

type PostCardProps = {
  post: Post;
};

const badgeStyles: Record<PostKind, string> = {
  achievement: "bg-badge-achievement text-badge-achievement-ink",
  activity: "bg-badge-activity text-badge-activity-ink",
  announcement: "bg-avatar-lilac text-avatar-lilac-ink",
};

const badgeLabels: Record<PostKind, string> = {
  achievement: "LOGRO",
  activity: "ACTIVIDAD",
  announcement: "ANUNCIO",
};

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="rounded-[20px] border border-line bg-paper px-[22px] py-5 shadow-[0_4px_16px_-12px_rgba(120,90,60,0.5)]">
      <div className="mb-[14px] flex items-center gap-3">
        <div
          className={`flex h-11 w-11 flex-none items-center justify-center rounded-full font-display text-[17px] font-semibold ${post.author.avatarClass}`}
        >
          {post.author.initials || <MegaphoneIcon />}
        </div>
        <div className="flex-1">
          <div className="font-display text-[16.5px] font-semibold text-ink">
            {post.author.name}
          </div>
          <div className="text-[12.5px] text-muted">
            {post.time} · {post.postedBy}
          </div>
        </div>
        <div
          className={`flex items-center gap-[7px] rounded-full px-3 py-[6px] ${badgeStyles[post.kind]}`}
        >
          <span className="h-2 w-2 rounded-full bg-current" />
          <span className="text-[12px] font-extrabold tracking-[0.5px]">
            {badgeLabels[post.kind]}
          </span>
        </div>
      </div>
      <div className="mb-[10px] text-[12.5px] text-muted">
        Para: {post.audience}
      </div>
      <p className="m-0 text-[15.5px] leading-[1.55] text-body">{post.body}</p>
      {post.photoCaption ? (
        <a
          href="#"
          className="mt-[14px] flex h-[200px] flex-col items-center justify-center gap-2 rounded-2xl border-[1.5px] border-dashed border-photo-border bg-photo-bg text-photo-text"
        >
          <PhotoIcon />
          <span className="text-[13.5px]">{post.photoCaption}</span>
        </a>
      ) : null}
      <PostActions likes={post.likes} comments={post.comments} />
    </article>
  );
}
