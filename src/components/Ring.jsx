/** Progress ring that turns into a check mark; driven by `data-s` on a parent. */
export default function Ring({ size, ...rest }) {
  return (
    <svg className="ring" width={size} height={size} viewBox="0 0 24 24" {...rest}>
      <circle className="t" cx="12" cy="12" r="9" />
      <circle className="p" cx="12" cy="12" r="9" />
      <path className="k" d="M5 12.500l4.700 4.700L19 7.500" />
    </svg>
  );
}
