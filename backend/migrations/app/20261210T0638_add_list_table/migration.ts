#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/e0a9fc6e79eebcd2ca61ca09690e118fcffa632a90eff53e53e00fe1e9732dc0/contract';
import endContract from '../../snapshots/e0a9fc6e79eebcd2ca61ca09690e118fcffa632a90eff53e53e00fe1e9732dc0/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/fe0bf5708e8e3a43caca0bfe0d0e31a7944e5324bdd36267fce71d3b95863e52/contract';
import startContract from '../../snapshots/fe0bf5708e8e3a43caca0bfe0d0e31a7944e5324bdd36267fce71d3b95863e52/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'List',
        columns: [
          col('boardId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'List',
        index: 'List_boardId_idx_74a7b59d',
        columns: ['boardId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'List',
        foreignKey: {
          name: 'List_boardId_fkey',
          columns: ['boardId'],
          references: { schema: 'public', table: 'Board', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
