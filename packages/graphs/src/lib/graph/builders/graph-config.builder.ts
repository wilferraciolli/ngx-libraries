import type { GraphDef, GraphSeries } from '../interfaces/graph-definition';

/** Fluent builder for a `GraphDef` — describe a graph's data once, then hand it to a graph component. */
export class GraphConfigBuilder {
  private readonly seriesList: GraphSeries[] = [];
  private labelsValue: string[] = [];
  private titleValue?: string;
  private maxValue?: number;

  public labels(labels: string[]): this {
    this.labelsValue = labels;
    return this;
  }

  /** One value per label; `null` where there is none, never 0. */
  public series(label: string, data: (number | null)[]): this {
    this.seriesList.push({ label, data });
    return this;
  }

  public title(title: string): this {
    this.titleValue = title;
    return this;
  }

  /** Where the value axis ends, for a bounded measure: 100 for a percentage, 5 for a 1-to-5 score. */
  public max(value: number): this {
    this.maxValue = value;
    return this;
  }

  public build(): GraphDef {
    return {
      labels: this.labelsValue,
      series: this.seriesList,
      title: this.titleValue,
      max: this.maxValue,
    };
  }
}

export function graphConfig(): GraphConfigBuilder {
  return new GraphConfigBuilder();
}
