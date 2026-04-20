// TODO: Implement metric-timeseries-sqlite
export interface MetricRecord {
  name: string;
  value: number;
  tags: Record<string, string>;
  timestamp: number;
}

export interface AggregateOptions {
  period: string;
  fn: "avg" | "min" | "max" | "sum" | "count" | "p50" | "p95" | "p99";
  start: Date;
  end?: Date;
  tags?: Record<string, string>;
}

export class MetricStore {
  constructor(private options?: { dbPath?: string }) {}
  
  async record(name: string, value: number, tags?: Record<string, string>): Promise<void> {
    throw new Error("Not implemented");
  }
  
  async recordBatch(metrics: Array<{ name: string; value: number; tags?: Record<string, string> }>): Promise<void> {
    throw new Error("Not implemented");
  }
  
  async query(name: string, opts?: { limit?: number; start?: Date; end?: Date }): Promise<MetricRecord[]> {
    throw new Error("Not implemented");
  }
  
  async aggregate(name: string, opts: AggregateOptions): Promise<Array<{ period: string; value: number }>> {
    throw new Error("Not implemented");
  }
}
