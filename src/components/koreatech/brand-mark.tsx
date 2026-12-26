import {approvedAssets} from '@/content/approved-assets';
export function BrandMark() {
  return (
    <svg viewBox="0 0 44 44" width="48" height="48" aria-hidden="true">
      <image href={approvedAssets.logoSmall} width="44" height="44" preserveAspectRatio="xMidYMid meet"/>
    </svg>
  );
}
