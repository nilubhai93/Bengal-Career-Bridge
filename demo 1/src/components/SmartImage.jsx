import { useState } from 'react';
import availableImages from 'virtual:available-images';
import { BatteryCharging, CarFront, GraduationCap, Sun } from 'lucide-react';
import { IMAGE_ASSETS } from '../config/config.js';

const FALLBACK_ICONS = {
  logo: GraduationCap,
  ev: CarFront,
  solar: Sun,
  battery: BatteryCharging,
};

export function SmartImage({
  assetKey,
  eager = false,
  className = '',
  placeholderClassName = '',
  iconClassName = 'w-12 h-12 text-navy',
}) {
  const [hasError, setHasError] = useState(false);
  const asset = IMAGE_ASSETS[assetKey];
  const isAvailable = Boolean(availableImages?.[assetKey]) && !hasError;
  const FallbackIcon = FALLBACK_ICONS[assetKey] || GraduationCap;

  if (!asset) {
    return null;
  }

  if (isAvailable) {
    return (
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={className}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={asset.alt}
      className={`flex items-center justify-center ${placeholderClassName}`}
    >
      <FallbackIcon className={iconClassName} aria-hidden="true" />
    </div>
  );
}
