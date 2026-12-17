import { existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { beforeEach, describe, expect, it } from 'vitest';
import processInputs from '../../lib/process';

const outputDirectory = join(__dirname, '__outputs__');

describe('End-to-end test', () => {
  beforeEach(() => {
    if (existsSync(outputDirectory)) {
      rmSync(outputDirectory, { recursive: true, force: true });
    }
  });
  it('Retrieves the "issue-severity" ValueSet from the FHIR R5 terminology server and generates an enum.', async () => {
    await processInputs({
      url: 'https://tx.fhir.org/r5/ValueSet/core-issue-severity/$expand?_format=json',
      outputDirectory,
      includeExportKeyword: true,
      enumType: 'both',
    });

    const { IssueSeverity, IssueSeverityCoding } = await import(join(outputDirectory, 'IssueSeverity'));

    expect(IssueSeverity.FATAL).toEqual('fatal');
    expect(IssueSeverityCoding.FATAL).toEqual({
      code: 'fatal',
      system: 'http://hl7.org/fhir/issue-severity',
      display: 'Fatal',
    });
  });
});
