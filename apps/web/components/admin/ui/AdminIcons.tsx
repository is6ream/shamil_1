import type { ComponentType, ReactNode, SVGProps } from "react";

import type { SectionIconKey } from "@/lib/admin/navigation";

/**
 * Линейные иконки админки — тем же пером, что иконки сайта (24×24,
 * штрих 1.7, `currentColor`). Декоративные: смысл несёт подпись рядом
 * или `aria-label` кнопки.
 */

type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;

function Svg({ children, ...rest }: IconProps & { readonly children: ReactNode }) {
  return (
    <svg
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function HomeIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </Svg>
  );
}

/** Пожертвования. */
export function DonationIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="m5 6 11-3 2 3m3 5h-5a2.5 2.5 0 0 0 0 5h5m-4.5-2.5h.01" />
    </Svg>
  );
}

export function TargetIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="11" cy="13" r="8.5" />
      <circle cx="11" cy="13" r="4.3" />
      <path d="m11 13 10-10m-4 0h4v4" />
    </Svg>
  );
}

/** Ход стройки: здание с куполом. */
export function BuildIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M3 21h12m-7 0V4l2-2 11 5H3l5-4m10 4v7h2v3l-3 1-1-2" />
    </Svg>
  );
}

export function NewsIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M6 7h12m-4 4h4m-4 4h4" />
      <rect x="6" y="10" width="5" height="6" rx=".7" />
    </Svg>
  );
}

export function TextIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M6 2h8l6 6v14H4V4l2-2Zm8 0v6h6M8 12h8m-8 4h8" />
    </Svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M3 19V5h6l3 3h9v11H3Zm0-8h18" />
    </Svg>
  );
}

export function GalleryIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8" cy="9" r="1.5" />
      <path d="m4 17 5-4 4 3 4-5 4 4" />
    </Svg>
  );
}

export function VideoIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m10 9 5 3-5 3V9Z" />
    </Svg>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="9" cy="8" r="3" />
      <path d="M2 20v-1a7 5 0 0 1 14 0v1Zm15-15a3 3 0 0 1 0 6m2 3c2 1 3 3 3 5" />
    </Svg>
  );
}

export function JournalIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="5" y="4" width="15" height="17" rx="2" />
      <path d="M3 7h5m-5 5h5m-5 5h5m3-8h6m-6 4h6m-6 4h4" />
    </Svg>
  );
}

export function KeyIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="5" y="10" width="14" height="11" rx="2" />
      <path d="M7 10V8a5 5 0 0 1 10 0v2m-5 5v2" />
    </Svg>
  );
}

export function LogoutIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M11 3H4v18h7m-3-9h13m-4-4 4 4-4 4" />
    </Svg>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M13 3h8v8m0-8L10 14M9 5H4v15h15v-6" />
    </Svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="m9 6 6 6-6 6" />
    </Svg>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="m6 9 6 6 6-6" />
    </Svg>
  );
}

/** Свернуть/развернуть сайдбар. */
export function SidebarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M9.5 4.5v15" />
    </Svg>
  );
}

export function MoreIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="5" cy="12" r="1" />
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
    </Svg>
  );
}

export function InboxIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M3 19V5h6l3 3h9v11H3Zm0-8h18" />
    </Svg>
  );
}

export function AlertIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6m0 4h.01" />
    </Svg>
  );
}

/** Источники пожертвований: столбики отчёта. */
export function ChartIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="19" cy="19" r="2" />
      <path d="M12 7v5H5v5m7-5h7v5" />
    </Svg>
  );
}

/** Короткие ссылки: два звена цепи. */
export function LinkIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="m10 13 4-4m-2-2 2-2a4 4 0 0 1 6 6l-2 2m-6 4-2 2a4 4 0 0 1-6-6l2-2" />
    </Svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v6l4 2" />
    </Svg>
  );
}

export function NeutralStatusIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8" />
    </Svg>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5m0-8h.01" />
    </Svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M4 12h16M12 4v16" />
    </Svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6" />
    </Svg>
  );
}

export function FilterIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z" />
    </Svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <circle cx="10" cy="10" r="6" />
      <path d="m14.5 14.5 6 6" />
    </Svg>
  );
}

export function EmailIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </Svg>
  );
}

export function EyeIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z" />
      <circle cx="12" cy="12" r="2.4" />
    </Svg>
  );
}

export function HiddenEyeIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="m3 3 18 18M10 6c5-1 10 3 12 6a20 20 0 0 1-4 4m-3 2C9 19 4 15 2 12a18 18 0 0 1 5-4" />
    </Svg>
  );
}

export function EditIcon(props: IconProps) {
  return (
    <Svg width={20} height={20} {...props}>
      <path d="m5 16 11-11 3 3L8 19l-4 1 1-4Zm9-9 3 3" />
    </Svg>
  );
}

/** Иконки разделов по ключу — навигация описана данными, без JSX. */
export const SECTION_ICONS = {
  home: HomeIcon,
  donations: DonationIcon,
  goals: TargetIcon,
  sources: ChartIcon,
  stages: BuildIcon,
  news: NewsIcon,
  content: TextIcon,
  media: ImageIcon,
  gallery: GalleryIcon,
  video: VideoIcon,
  links: LinkIcon,
  users: UsersIcon,
  audit: JournalIcon,
  account: KeyIcon,
} as const satisfies Readonly<Record<SectionIconKey, ComponentType<IconProps>>>;
