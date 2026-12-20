/** The logo's three pieces, traced from /logo/Logo.png. One per service. */
export const SHARDS = {
  red: "18,174 171,134 227,231 92,463",
  amber: "130,15 413,92 376,245 261,245",
  green: "230,269 500,268 291,478 176,365",
} as const;

export type ShardName = keyof typeof SHARDS;

export function Shards({
  className,
  fills,
}: {
  className?: string;
  /** Class per piece, so each place can colour or animate them itself. */
  fills: Record<ShardName, string>;
}) {
  return (
    <svg viewBox="0 0 512 494" aria-hidden="true" className={className}>
      {(Object.keys(SHARDS) as ShardName[]).map((name) => (
        <polygon key={name} points={SHARDS[name]} className={fills[name]} />
      ))}
    </svg>
  );
}
