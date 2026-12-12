// Line icons shared by the hero tiles, service cards and promo banner.
// Stroke-based so they take the colour of the surrounding text.

type IconProps = { className?: string };

function Svg({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const WifiIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M5 18a28 28 0 0 1 38 0" />
    <path d="M11 25a19 19 0 0 1 26 0" />
    <path d="M17 32a10 10 0 0 1 14 0" />
    <circle cx="24" cy="38.5" r="2" fill="currentColor" />
  </Svg>
);

export const PackageIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M24 5l16 8.5v21L24 43 8 34.5v-21L24 5z" />
    <path d="M8 13.5L24 22l16-8.5M24 22v21" />
  </Svg>
);

export const HotspotIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="24" cy="24" r="4" />
    <path d="M15.5 15.5a12 12 0 0 0 0 17M32.5 15.5a12 12 0 0 1 0 17" />
    <path d="M9.5 9.5a20 20 0 0 0 0 29M38.5 9.5a20 20 0 0 1 0 29" />
  </Svg>
);

export const CartIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M5 7h6l4 21h20l4-15H13" />
    <circle cx="19" cy="37" r="2.5" />
    <circle cx="33" cy="37" r="2.5" />
  </Svg>
);

export const TrackIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="24" cy="24" r="17" />
    <circle cx="24" cy="24" r="8" />
    <path d="M24 24l10-10" />
    <circle cx="24" cy="24" r="1.5" fill="currentColor" />
  </Svg>
);

export const AlertIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M24 6L4 41h40L24 6z" />
    <path d="M24 19v10" />
    <circle cx="24" cy="34.5" r="1.5" fill="currentColor" />
  </Svg>
);

export const ToolsIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M30 8a10 10 0 0 0-9 13.5L7 35.5a3.5 3.5 0 0 0 5 5l14-14A10 10 0 0 0 40 18l-6.5 6.5-6-1-1-6L33 11a10 10 0 0 0-3-3z" />
  </Svg>
);

export const PulseIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M3 25h10l5-14 8 28 5-14h14" />
  </Svg>
);

export const HeadsetIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M7 28v-4a17 17 0 0 1 34 0v4" />
    <rect x="5" y="28" width="8" height="12" rx="3" />
    <rect x="35" y="28" width="8" height="12" rx="3" />
    <path d="M39 40c0 3-4 4-9 4" />
  </Svg>
);

export const PinIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M24 44s14-12 14-23a14 14 0 1 0-28 0c0 11 14 23 14 23z" />
    <circle cx="24" cy="21" r="5" />
  </Svg>
);

export const RouterIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="5" y="26" width="38" height="13" rx="3" />
    <circle cx="13" cy="32.5" r="1.5" fill="currentColor" />
    <circle cx="19" cy="32.5" r="1.5" fill="currentColor" />
    <path d="M14 26L10 12M34 26l4-14M24 26V9" />
  </Svg>
);

export const ArrowCircleIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="11" fill="currentColor" />
    <path d="M8 12h8m-3-3.5l3.5 3.5-3.5 3.5" stroke="rgb(var(--color-paper-50))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CheckIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const ArrowRightIcon = ({ className }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const PhoneIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M13 6h6l3 9-4.5 3a26 26 0 0 0 11 11L31 25l9 3v6a4 4 0 0 1-4 4C20 38 8 26 9 10a4 4 0 0 1 4-4z" />
  </Svg>
);

export const MailIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <rect x="5" y="9" width="38" height="30" rx="4" />
    <path d="M6 12l18 14 18-14" />
  </Svg>
);

export const ClockIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="24" cy="24" r="18" />
    <path d="M24 13v11l7 5" />
  </Svg>
);

export const ChatIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <path d="M6 10a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H20l-9 8v-8h-1a4 4 0 0 1-4-4V10z" />
    <path d="M15 17h18M15 24h11" />
  </Svg>
);

export const QuestionIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="24" cy="24" r="18" />
    <path d="M18.5 19a5.5 5.5 0 1 1 8 4.9c-1.6.9-2.5 1.9-2.5 3.6" />
    <circle cx="24" cy="33" r="1.4" fill="currentColor" />
  </Svg>
);

export const UsersIcon = ({ className }: IconProps) => (
  <Svg className={className}>
    <circle cx="17" cy="16" r="6" />
    <path d="M5 40c0-7 5-12 12-12s12 5 12 12" />
    <circle cx="33" cy="18" r="5" />
    <path d="M32 28c6 0 11 4 11 11" />
  </Svg>
);
