import { CommentIcon, HeartIcon } from "./icons";

type PostActionsProps = {
  likes: number;
  comments: number;
};

export function PostActions({ likes, comments }: PostActionsProps) {
  return (
    <div className="mt-4 flex items-center gap-[18px] border-t border-divider-soft pt-[14px]">
      <span className="flex items-center gap-[7px] text-[14px] font-bold text-like">
        <HeartIcon />
        {likes}
      </span>
      <a
        href="#"
        className="flex items-center gap-[7px] text-[14px] font-bold text-muted-strong"
      >
        <CommentIcon />
        {comments}
      </a>
      <span className="flex-1" />
      <a href="#" className="text-[14px] font-extrabold text-edit">
        Editar
      </a>
    </div>
  );
}
