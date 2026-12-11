import React from 'react';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../config/BusinessConfig';

export function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.504 2 2 6.504 2 12.031c0 1.766.462 3.49 1.339 5.01L2 22l5.092-1.336a9.97 9.97 0 0 0 4.939 1.301h.004c5.526 0 10.03-4.504 10.03-10.031C22.065 6.504 17.558 2 12.031 2Zm5.839 14.274c-.246.693-1.43 1.326-1.976 1.41-.501.076-1.153.109-1.856-.116-.429-.136-.979-.319-1.681-.622-2.961-1.278-4.896-4.265-5.043-4.462-.147-.197-1.203-1.601-1.203-3.054 0-1.453.761-2.167 1.031-2.463.271-.295.59-.369.787-.369.197 0 .394.002.566.01.182.009.426-.069.667.51.246.591.836 2.043.91 2.19.074.148.123.32.025.517-.098.197-.148.32-.295.492-.147.173-.31.386-.443.518-.148.148-.301.308-.129.603.172.295.766 1.264 1.646 2.049 1.132 1.009 2.086 1.322 2.381 1.47.295.147.468.123.64-.074.172-.197.738-.861.935-1.156.197-.295.394-.246.665-.148.271.098 1.723.813 2.018.96.295.148.492.222.566.345.074.123.074.714-.172 1.407Z" />
    </svg>
  );
}

interface WhatsAppButtonProps {
  message: string;
  context: string;
  children: React.ReactNode;
  variant?: 'primary' | 'outline' | 'whatsapp' | 'ghost';
  className?: string;
  onAfterClick?: () => void;
}

export function WhatsAppButton({
  message,
  context,
  children,
  variant = 'whatsapp',
  className = '',
  onAfterClick,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(message);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps['variant']>, string> = {
    whatsapp:
      'bg-[#211C19] text-[#FAF7F0] border border-[#211C19] hover:bg-[#C6A46A] hover:border-[#C6A46A] hover:text-[#211C19]',
    primary:
      'bg-[#C6A46A] text-[#211C19] border border-[#C6A46A] hover:bg-[#A8874E] hover:border-[#A8874E] hover:text-[#FFFDF8]',
    outline:
      'btn-gold-wipe border border-[#C6A46A] text-[#40352F] hover:text-[#211C19] bg-transparent',
    ghost:
      'text-[#A8874E] hover:text-[#211C19] underline-offset-4 hover:underline bg-transparent px-0 py-0',
  };

  const basePadding =
    variant === 'ghost' ? '' : 'px-5 py-2.5 text-sm font-medium tracking-wide';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        trackWhatsAppClick(context, message);
        onAfterClick?.();
      }}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A46A] cursor-pointer ${basePadding} ${variantClasses[variant]} ${className}`}
    >
      <WhatsAppIcon className="w-4 h-4 shrink-0" />
      <span>{children}</span>
    </a>
  );
}
