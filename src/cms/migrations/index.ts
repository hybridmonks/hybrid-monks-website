import * as migration_20261226_211024_initial from './20261226_211024_initial';

export const migrations = [
  {
    up: migration_20261226_211024_initial.up,
    down: migration_20261226_211024_initial.down,
    name: '20261226_211024_initial'
  },
];
