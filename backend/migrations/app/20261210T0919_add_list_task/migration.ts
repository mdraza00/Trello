#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/9e2e30e1226dfb9c736fff90f4c30f52059c343b08546d54b61aed74db2f31b9/contract';
import endContract from '../../snapshots/9e2e30e1226dfb9c736fff90f4c30f52059c343b08546d54b61aed74db2f31b9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e0a9fc6e79eebcd2ca61ca09690e118fcffa632a90eff53e53e00fe1e9732dc0/contract';
import startContract from '../../snapshots/e0a9fc6e79eebcd2ca61ca09690e118fcffa632a90eff53e53e00fe1e9732dc0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'ListTask',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('listId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('title', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ListTask',
        index: 'ListTask_listId_idx_0033d367',
        columns: ['listId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ListTask',
        foreignKey: {
          name: 'ListTask_listId_fkey',
          columns: ['listId'],
          references: { schema: 'public', table: 'List', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
