import { schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

// Sem migrations ainda (schema na versão 1). Novas mudanças de schema
// entram aqui com toVersion/steps conforme o banco evoluir.
export default schemaMigrations({
  migrations: [],
});
