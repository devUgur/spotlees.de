/**
 * The hero's illustration, drawn for this demo: a facade of windows. A dull layer is wiped away once and a
 * strip of light passes over the glass. No photo, because the original images had no licence record.
 */
export function HeroVisual() {
  const rows = [0, 1, 2];
  const columns = [0, 1, 2, 3];
  return (
    <div aria-hidden="true" className="relative overflow-hidden rounded-card border border-line bg-brand-soft p-5 sm:p-7">
      <div className="grid grid-cols-4 gap-3 sm:gap-4">
        {rows.flatMap((row) =>
          columns.map((column) => (
            <div key={`${row}-${column}`} className="aspect-[3/4] rounded-lg bg-gradient-to-br from-paper via-paper to-brand-soft shadow-sm ring-1 ring-line" />
          )),
        )}
      </div>
      <div className="wipe absolute inset-0 bg-muted/35" />
      <div className="shine absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-paper/80 to-transparent" />
    </div>
  );
}
