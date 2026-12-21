/** One series. Colours come from the house categorical palette, in series order — never the app. */
export interface GraphSeries {
  label: string;
  /**
   * One value per label. `null` where there is none (too few answers to show, nothing recorded that
   * week): no bar or slice, a gap in a line, a dash in the data table. Never 0 for "missing".
   */
  data: (number | null)[];
}

export interface GraphDef {
  /** Category labels — the x-axis categories for a bar/line graph, or the slice labels for a pie. */
  labels: string[];
  series: GraphSeries[];
  title?: string;
  /**
   * Where the value axis ends, for a bounded measure (100 for a percentage, 5 for a 1-to-5 score), so
   * a value isn't drawn nearer the top than it is. Bar, line and radar graphs; the axis starts at 0.
   */
  max?: number;
}
