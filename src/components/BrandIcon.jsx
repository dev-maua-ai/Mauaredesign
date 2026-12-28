import { brandIcons } from '../data/brandIcons.js';

/** Logo of a connected app, in its own colour unless `fill` is given. */
export default function BrandIcon({ name, size, fill, ...rest }) {
  const icon = brandIcons[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...rest}>
      <path d={icon.d} fill={fill ?? icon.fill} />
    </svg>
  );
}
