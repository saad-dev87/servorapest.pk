import Link from "next/link";
import Image from "next/image";

export function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      className="brand"
      href="/#home"
      aria-label="Servora home"
      onClick={onClick}
    >
      <Image src="/servora.svg" alt="" width={43} height={49} unoptimized />
      SERVORA
    </Link>
  );
}

export function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M3.4 17.1a10 10 0 1 1 3.8 3.7L2 22.1Z" />
      <path
        fill="currentColor"
        stroke="none"
        d="M8 6.7c.4-.3 1.4-.3 1.6.2l1.1 2.6c.2.6-.5 1.2-1 1.8a8.6 8.6 0 0 0 3.9 3.4c.6-.6 1-1.7 1.6-1.5l2.6 1.2c.6.3.2 1.8-.3 2.3-1 .9-2.3 1.2-4.7.1-2.5-1-5.1-3.7-6-6.3-.5-1.5.1-3 1.2-3.8Z"
      />
    </svg>
  );
}
