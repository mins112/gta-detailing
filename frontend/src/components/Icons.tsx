/** Bộ icon SVG — chép nguyên đường vẽ từ theme WordPress cũ (bộ Lucide). */
type Props = { size?: number; className?: string; strokeWidth?: number };

const chung = (size: number, strokeWidth: number, className?: string) => ({
  xmlns: 'http://www.w3.org/2000/svg',
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  className,
});

export const IconX = ({ size = 32, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

export const IconMenu = ({ size = 32, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <line x1="4" x2="20" y1="12" y2="12" />
    <line x1="4" x2="20" y1="6" y2="6" />
    <line x1="4" x2="20" y1="18" y2="18" />
  </svg>
);

export const IconSearch = ({ size = 24, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

export const IconUser = ({ size = 24, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export const IconMapPin = ({ size = 16, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconPlayCircle = ({ size = 48, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
  </svg>
);

export const IconArrowLeft = ({ size = 16, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </svg>
);

export const IconTag = ({ size = 12, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
    <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
  </svg>
);

export const IconCalendar = ({ size = 18, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

export const IconSend = ({ size = 20, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <path d="m22 2-7 20-4-9-9-4Z" />
    <path d="M22 2 11 13" />
  </svg>
);

export const IconPhone = ({ size = 24, className, strokeWidth = 2 }: Props) => (
  <svg {...chung(size, strokeWidth, className)}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
