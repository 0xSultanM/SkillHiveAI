const WEEKS = 52;

function levelFor(week: number, day: number): number {
  const v = Math.sin((week + 2) * 0.7 + day * 1.3) * 0.5 + 0.5;
  if (v > 0.78) return 4;
  if (v > 0.56) return 3;
  if (v > 0.34) return 2;
  if (v > 0.18) return 1;
  return 0;
}

export function Heatmap() {
  const cols: { level: number; minutes: number }[][] = [];
  for (let w = 0; w < WEEKS; w++) {
    const col: { level: number; minutes: number }[] = [];
    for (let d = 0; d < 7; d++) {
      const level = levelFor(w, d);
      col.push({ level, minutes: level ? level * 10 + (w % 3) * 3 : 0 });
    }
    cols.push(col);
  }

  return (
    <>
      <div className="heat-scroll">
        <div className="heat" role="img" aria-label="Study activity heatmap for the last 12 months">
          {cols.map((col, ci) => (
            <div className="hcol" key={ci}>
              {col.map((cell, di) => (
                <span
                  key={di}
                  className={`cell l${cell.level}`}
                  title={cell.minutes ? `${cell.minutes} min studied` : "No study"}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="heat-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((l) => (
          <span key={l} className={`cell${l ? ` l${l}` : ""}`} />
        ))}
        <span>More</span>
      </div>
    </>
  );
}