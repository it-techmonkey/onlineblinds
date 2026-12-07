import Image from 'next/image';
import { businessWhatsAppHref } from '@/data/business';

const styles = `
  .ob-whatsapp {
    position: fixed;
    z-index: 35;
    right: calc(16px + env(safe-area-inset-right, 0px));
    bottom: calc(16px + env(safe-area-inset-bottom, 0px));
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 50px;
    padding: 0 15px 0 12px;
    border: 1px solid #639371;
    border-radius: 999px;
    background: #fff;
    color: #173d2c;
    font-size: 14px;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
    box-shadow: 0 4px 16px rgb(0 0 0 / 20%);
  }

  .ob-whatsapp:hover { background: #f3fbf6; }
  .ob-whatsapp:focus-visible { outline: 2px solid #14613a; outline-offset: 3px; }

  body:has([data-gtm-location="sticky-bar"]) .ob-whatsapp {
    bottom: calc(96px + env(safe-area-inset-bottom, 0px));
  }
`;

export default function WhatsAppButton() {
  if (!businessWhatsAppHref) return null;

  return (
    <>
      <style>{styles}</style>
      <a className="ob-whatsapp" href={businessWhatsAppHref} target="_blank" rel="noopener noreferrer">
        <Image src="/icons/whatsapp.webp" alt="" width={26} height={26} unoptimized />
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
}
