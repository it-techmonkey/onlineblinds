import { DELIVERY_NOTICE } from '@/data/promotions';

// Two identical halves; the track scrolls by one half, so the loop has no seam.
const COPIES_PER_HALF = 4;

const DeliveryNotice = () => {
  if (!DELIVERY_NOTICE.enabled) return null;

  return (
    <div className="delivery-notice relative z-[60] overflow-hidden bg-[#151a28] text-white">
      <div className="delivery-notice-track">
        {[0, 1].map((half) => (
          <div key={half} className="delivery-notice-half" aria-hidden={half > 0 || undefined}>
            {Array.from({ length: COPIES_PER_HALF }, (_, copy) => (
              <p key={copy} aria-hidden={copy > 0 || undefined} className="px-6 py-2 text-[12px] font-bold md:px-11 md:text-[13.5px]">
                {DELIVERY_NOTICE.message}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DeliveryNotice;
