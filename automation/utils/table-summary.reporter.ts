import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

interface SummaryRow {
  Project: string;
  Test: string;
  Status: string;
  Duration: string;
}

/** Prints a compact console table summarizing each test's final status and duration. */
class TableSummaryReporter implements Reporter {
  private readonly rows = new Map<string, SummaryRow>();

  public onTestEnd(test: TestCase, result: TestResult): void {
    const project = test.parent.project()?.name ?? 'default';
    this.rows.set(test.id, {
      Project: project,
      Test: test.title,
      Status: result.status,
      Duration: `${result.duration} ms`
    });
  }

  public onEnd(): void {
    if (this.rows.size === 0) return;
    console.log('\nTest Summary:');
    console.table([...this.rows.values()]);
  }
}

export default TableSummaryReporter;
