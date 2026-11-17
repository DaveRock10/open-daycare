import { currentUser, posts } from "@/_data/mock/mock";
import { FeedSidebar } from "./_components/feed/feed-sidebar";
import { CameraIcon } from "./_components/feed/icons";
import { PostCard } from "./_components/feed/post-card";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-cream">
      <FeedSidebar />

      <main className="h-screen min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-[760px] px-5 pb-20 pt-24 md:px-10 md:pb-20 md:pt-[34px]">
          <div className="mb-6">
            <div className="mb-1 text-[12.5px] font-extrabold tracking-[0.8px] text-brick">
              {currentUser.roomLabel}
            </div>
            <h1 className="m-0 font-display text-[30px] font-semibold text-ink">
              {currentUser.greeting}
            </h1>
            <p className="mb-0 mt-[5px] text-[14.5px] text-muted-strong">
              {currentUser.childrenAndDate}
            </p>
          </div>

          <a
            href="#"
            className="mb-6 flex items-center gap-[14px] rounded-[18px] border border-line bg-paper px-[18px] py-[14px] shadow-[0_4px_14px_-10px_rgba(120,90,60,0.4)]"
          >
            <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-coral font-display text-[16px] font-semibold text-white">
              {currentUser.initials}
            </div>
            <span className="flex-1 text-[15px] text-muted">
              Compartí un momento…
            </span>
            <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[12px] bg-peach text-like">
              <CameraIcon />
            </span>
          </a>

          <div className="mb-[14px] flex items-center gap-[14px]">
            <span className="text-[12.5px] font-extrabold tracking-[0.8px] text-label">
              PUBLICADO HOY
            </span>
            <span className="h-px flex-1 bg-divider" />
          </div>

          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
