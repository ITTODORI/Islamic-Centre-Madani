import React from 'react';
import { FOLDERS, PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from './data';
import type { FolderId, NavId } from './types';

interface SideBarProps {
  activeNav: NavId;
  activeFolder?: FolderId | null;
  showUpgrade: boolean;
  mobileOpen: boolean;
  logoSrc?: string;
  onSelectNav: (id: NavId) => void;
  onSelectFolder?: (id: FolderId) => void;
  onCreateFolder?: () => void;
  onDismissUpgrade: () => void;
  onCloseMobile: () => void;
}

const NavIcon: React.FC<{ id: NavId; active: boolean }> = ({ id, active }) => {
  const cls = `h-4 w-4 shrink-0 ${active ? 'text-[#111827]' : 'text-[#6b7280]'}`;

  if (id === 'search') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="7.5" />
        <path d="M21 21l-4.35-4.35" />
      </svg>
    );
  }
  if (id === 'dashboard') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (id === 'analytics') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 19V9m6 10V5m6 14v-7m4 7v-4" />
      </svg>
    );
  }
  if (id === 'reports') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </svg>
    );
  }
  if (id === 'agents') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="6" width="16" height="13" rx="3" />
        <path d="M12 2v4M9 12h.01M15 12h.01M9 16h6" />
      </svg>
    );
  }
  if (id === 'workflows') {
    return (
      <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="6" cy="6" r="2.5" />
        <circle cx="18" cy="12" r="2.5" />
        <circle cx="6" cy="18" r="2.5" />
        <path d="M8.5 6.5l7 4.5m0 2l-7 4.5" />
      </svg>
    );
  }
  if (id === 'article') {
    return (
      <svg
        className={cls}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <path d="M8 7h8M8 11h8" />
      </svg>
    );
  }
  return (
    <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
};

const NavItems: React.FC<{
  items: { id: NavId; label: string; shortcut?: string }[];
  activeNav: NavId;
  onSelectNav: (id: NavId) => void;
  onCloseMobile: () => void;
}> = ({ items, activeNav, onSelectNav, onCloseMobile }) => (
  <>
    {items.map((item) => {
      const isActive = activeNav === item.id;
      return (
        <button
          key={item.id}
          type="button"
          onClick={() => {
            onSelectNav(item.id);
            onCloseMobile();
          }}
          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-[13.5px] transition-colors ${
            isActive
              ? 'bg-white font-medium text-[#111827] shadow-[0_2px_8px_rgba(17,24,39,0.08)] ring-1 ring-[#e5e7eb]/70'
              : 'text-[#4b5563] hover:bg-[#eef0f3] hover:text-[#111827]'
          }`}
        >
          <span className="flex items-center gap-2.5">
            <NavIcon id={item.id} active={isActive} />
            <span>{item.label}</span>
          </span>
          {item.shortcut && (
            <span className="rounded border border-[#e5e7eb] bg-white px-1.5 py-0.5 text-[10.5px] text-[#9ca3af]">
              {item.shortcut}
            </span>
          )}
        </button>
      );
    })}
  </>
);

const SidebarBody: React.FC<Omit<SideBarProps, 'mobileOpen'>> = ({
  activeNav,
  activeFolder = null,
  showUpgrade,
  logoSrc = '/src/Logo.svg',
  onSelectNav,
  onSelectFolder,
  onCreateFolder,
  onDismissUpgrade,
  onCloseMobile,
}) => (
  <div className="flex h-full flex-col justify-between px-3 py-3.5 text-[#374151]">
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 shadow-[0_2px_8px_rgba(17,24,39,0.08)]">
        <div className="flex items-center gap-2.5">
          <img src={logoSrc} alt="Madani logo" className="h-6 w-6 rounded-md object-contain" />
          <span className="text-[14px] font-semibold tracking-tight text-[#111827]">Madani</span>
        </div>
        <span className="text-[11px] leading-none text-[#9ca3af]">⇵</span>
      </div>

      <nav className="space-y-0.5" aria-label="Primary Navigation">
        <NavItems
          items={PRIMARY_NAV_ITEMS}
          activeNav={activeNav}
          onSelectNav={onSelectNav}
          onCloseMobile={onCloseMobile}
        />
      </nav>

      <nav className="mt-1 space-y-0.5 border-t border-[#e1e4e7] pt-2" aria-label="Workspace Navigation">
        <NavItems
          items={SECONDARY_NAV_ITEMS}
          activeNav={activeNav}
          onSelectNav={onSelectNav}
          onCloseMobile={onCloseMobile}
        />
      </nav>

      <div className="mt-1 space-y-1 border-t border-[#e1e4e7] pt-2" aria-label="Folders Navigation">
        {FOLDERS.map((folder) => {
          const isFolderActive = activeFolder === folder.id;
          return (
            <button
              key={folder.id}
              type="button"
              onClick={() => {
                onSelectFolder?.(folder.id);
                onCloseMobile();
              }}
              className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] transition ${
                isFolderActive
                  ? 'bg-white font-medium text-[#111827] shadow-[0_2px_8px_rgba(17,24,39,0.08)] ring-1 ring-[#e5e7eb]/70'
                  : 'text-[#4b5563] hover:bg-[#eef0f3] hover:text-[#111827]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <svg
                  className={`h-4 w-4 ${isFolderActive ? 'text-[#111827]' : 'text-[#6b7280]'}`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z" />
                </svg>
                <span className="truncate">{folder.label}</span>
              </span>
              <span className="text-xs text-[#9ca3af]">›</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => {
            onCreateFolder?.();
            onCloseMobile();
          }}
          className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] text-[#6b7280] transition hover:bg-[#eef0f3] hover:text-[#111827]"
        >
          <svg className="h-4 w-4 text-[#9ca3af]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7zM12 10v4m-2-2h4" />
          </svg>
          <span>Create folder</span>
        </button>
      </div>
    </div>

    {showUpgrade && (
      <div className="relative mt-4 rounded-[9px] border border-[#e1e4e7] bg-white p-[10px] shadow-[0_5px_14px_rgba(17,24,39,0.06)]">
        <div className="mb-[10px] flex items-start justify-between">
          <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[7px] border border-[#eceef0] bg-[#f7f8f8] text-[#374151]">
            <svg className="h-[17px] w-[17px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
            </svg>
          </div>
          <button
            type="button"
            onClick={onDismissUpgrade}
            className="-mr-0.5 -mt-0.5 rounded-md p-1 text-[#aeb4bb] transition hover:bg-[#f3f4f6] hover:text-[#4b5563]"
            aria-label="Dismiss upgrade banner"
          >
            <svg className="h-[13px] w-[13px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <h3 className="mb-[6px] text-[13.5px] font-semibold leading-[17px] tracking-[-0.01em] text-[#111827]">
          Upgrade to Pro
        </h3>
        <p className="text-[11.5px] leading-[16px] text-[#5f6670]">
          Run unlimited agents and add your own models.
        </p>
        <button
          type="button"
          className="mt-[12px] flex h-[34px] w-full items-center justify-center rounded-[8px] bg-[#1a1a1d] text-[12px] font-semibold text-white shadow-[0_5px_12px_rgba(17,24,39,0.22)] transition duration-150 hover:-translate-y-px hover:bg-[#29292d] active:translate-y-0"
        >
          Upgrade now
        </button>
      </div>
    )}
  </div>
);

export const SideBar: React.FC<SideBarProps> = ({
  mobileOpen,
  onCloseMobile,
  ...rest
}) => (
  <>
    <aside className="hidden w-[228px] shrink-0 lg:block">
      <div className="sticky top-3 h-[calc(100vh-1.5rem)] overflow-y-auto rounded-l-2xl">
        <SidebarBody {...rest} onCloseMobile={onCloseMobile} />
      </div>
    </aside>

    {mobileOpen && (
      <div className="fixed inset-0 z-50 flex lg:hidden">
        <div className="fixed inset-0 bg-black/35 backdrop-blur-[1px]" onClick={onCloseMobile} />
        <aside className="relative z-10 h-full w-[256px] max-w-[82vw] border-r border-[#e5e7eb] bg-[#f3f4f6] shadow-xl">
          <SidebarBody {...rest} onCloseMobile={onCloseMobile} />
        </aside>
      </div>
    )}
  </>
);
