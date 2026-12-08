#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract';
import startContract from '../../snapshots/de0326a8209b6a1a2663b6c532079b8e86f21dae6728979fa9cb63826a867b5e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e373844cff7eb0f41b0c4a4e2ac20f5ce3909d72acb1c995f4f0e6c81133be28/contract';
import endContract from '../../snapshots/e373844cff7eb0f41b0c4a4e2ac20f5ce3909d72acb1c995f4f0e6c81133be28/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'Post' }),
      this.setNotNull({ schema: 'public', table: 'User', column: 'name' }),
      this.setNotNull({ schema: 'public', table: 'User', column: 'username' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'password',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_username_key',
        columns: ['username'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
