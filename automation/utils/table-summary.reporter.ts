import fs from 'node:fs';
import path from 'node:path';
import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

interface SummaryRow {
  Project: string;
  Test: string;
  Status: string;
  Duration: string;
}

/** Prints a console table and writes a Markdown summary for GitHub Actions. */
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

    const entries = [...this.rows.values()];
    console.log('\nTest Summary:');
    console.table(entries);

    const passed = entries.filter((row) => row.Status === 'passed').length;
    const failed = entries.filter((row) => row.Status !== 'passed' && row.Status !== 'skipped').length;
    const skipped = entries.filter((row) => row.Status === 'skipped').length;

    const lines = [
      '### Playwright Test Summary',
      '',
      `**Total:** ${entries.length} | **Passed:** ${passed} | **Failed:** ${failed} | **Skipped:** ${skipped}`,
      '',
      '| Project | Test | Status | Duration |',
      '| --- | --- | --- | --- |',
      ...entries.map((row) => {
        const icon = row.Status === 'passed' ? '✅' : row.Status === 'skipped' ? '⏭️' : '❌';
        const safeTest = row.Test.replace(/\|/g, '\\|');
        return `| ${row.Project} | ${safeTest} | ${icon} ${row.Status} | ${row.Duration} |`;
      }),
      ''
    ];

    const summaryPath = path.resolve(process.cwd(), 'reports', 'summary.md');
    fs.mkdirSync(path.dirname(summaryPath), { recursive: true });
    fs.writeFileSync(summaryPath, lines.join('\n'), 'utf8');
  }
}

export default TableSummaryReporter;
