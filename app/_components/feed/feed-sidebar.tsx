"use client";

import { useState } from "react";
import type { IconKey } from "@/_data/mock/mock";
import { currentUser, navItems } from "@/_data/mock/mock";
import {
  AccountIcon,
  ChildrenIcon,
  CloseIcon,
  FeedIcon,
  LogoutIcon,
  MenuIcon,
  NoticesIcon,
  PlusIcon,
  SunIcon,
} from "./icons";

const navIcons: Record<IconKey, typeof FeedIcon> = {
  feed: FeedIcon,
  children: ChildrenIcon,
  notices: NoticesIcon,
  account: AccountIcon,
};

export function FeedSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menú"
        className="fixed left-4 top-4 z-30 flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-ink shadow-md md:hidden"
      >
        <MenuIcon />
      </button>

      {isOpen ? (
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar menú"
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
        />
      ) : null}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-line bg-paper px-4 py-6 transition-transform duration-200 md:sticky md:top-0 md:bottom-auto md:z-auto md:h-screen md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={close}
          aria-label="Cerrar menú"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg text-nav md:hidden"
        >
          <CloseIcon />
        </button>

        <a href="#" onClick={close} className="flex items-center gap-[11px] px-2 pb-[22px] pt-1">
          <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-[12px] bg-[linear-gradient(155deg,var(--color-coral-light),var(--color-coral))] text-white">
            <SunIcon />
          </div>
          <div>
            <div className="font-display text-[17px] font-semibold leading-none text-ink">
              OpenDayCare
            </div>
            <div className="mt-[2px] text-[11.5px] text-muted">Sala Soles</div>
          </div>
        </a>

        <a
          href="#"
          onClick={close}
          className="mb-[18px] flex w-full items-center justify-center gap-2 rounded-[14px] bg-[linear-gradient(180deg,var(--color-coral-top),var(--color-coral-bottom))] px-3 py-3 text-[14.5px] font-extrabold text-white shadow-[0_8px_18px_-8px_rgba(238,129,100,0.75)]"
        >
          <PlusIcon />
          Nueva publicación
        </a>

        <nav className="flex flex-1 flex-col gap-1">
          {navItems.map((item) => {
            const Icon = navIcons[item.icon];
            return (
              <a
                key={item.icon}
                href={item.href}
                onClick={close}
                className={`flex items-center gap-3 rounded-xl px-3 py-[11px] text-[14.5px] ${
                  item.active
                    ? "bg-peach font-extrabold text-brick"
                    : "font-semibold text-nav"
                }`}
              >
                <Icon />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="mt-[10px] border-t border-line pt-[14px]">
          <div className="flex items-center gap-[11px] px-2 py-[6px]">
            <div className="flex h-[38px] w-[38px] flex-none items-center justify-center rounded-full bg-coral font-display text-[16px] font-semibold text-white">
              {currentUser.initials}
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-extrabold text-ink">
                {currentUser.name}
              </div>
              <div className="text-[12px] text-muted">{currentUser.role}</div>
            </div>
            <a
              href="#"
              aria-label="Cerrar sesión"
              onClick={close}
              className="flex h-8 w-8 flex-none items-center justify-center rounded-[10px] bg-cream text-muted-strong"
            >
              <LogoutIcon />
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
