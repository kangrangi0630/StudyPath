import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { buildAll, OUTPUTS } from '../../scripts/build-sql.mjs';
import { consentAgeFor } from '../../src/domain/consent.ts';
import { createDb } from './helpers.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

test('생성된 SQL이 TS 원본과 같다 (다르면 npm run db:build)', () => {
  const built = buildAll();
  for (const [name, path] of Object.entries(OUTPUTS)) {
    assert.equal(readFileSync(join(ROOT, path), 'utf8'), built[name], path);
  }
});

test('SQL의 동의 기준 연령이 TS consentAgeFor와 같다', async () => {
  const db = await createDb();
  for (const country of ['KR', 'US', 'JP', 'VN', 'cn', 'SG', 'ZZ']) {
    const { rows } = await db.query('select public.guardian_consent_min_age($1) as age', [country]);
    assert.equal(rows[0].age, consentAgeFor(country), country);
  }
});
