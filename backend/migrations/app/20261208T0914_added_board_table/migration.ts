#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/e373844cff7eb0f41b0c4a4e2ac20f5ce3909d72acb1c995f4f0e6c81133be28/contract';
import startContract from '../../snapshots/e373844cff7eb0f41b0c4a4e2ac20f5ce3909d72acb1c995f4f0e6c81133be28/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/fe0bf5708e8e3a43caca0bfe0d0e31a7944e5324bdd36267fce71d3b95863e52/contract';
import endContract from '../../snapshots/fe0bf5708e8e3a43caca0bfe0d0e31a7944e5324bdd36267fce71d3b95863e52/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Board',
        columns: [
          col('boardBackground', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('boardTitle', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Board',
        index: 'Board_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Board',
        foreignKey: {
          name: 'Board_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
