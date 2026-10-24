import { createTable, schemaMigrations } from '@nozbe/watermelondb/Schema/migrations';

// Migrations do banco. A v2 adiciona a tabela de lojas (área de admin).
export default schemaMigrations({
  migrations: [
    {
      toVersion: 2,
      steps: [
        createTable({
          name: 'stores',
          columns: [
            { name: 'name', type: 'string' },
            { name: 'address', type: 'string', isOptional: true },
            { name: 'phone', type: 'string', isOptional: true },
            { name: 'hours', type: 'string', isOptional: true },
            { name: 'latitude', type: 'number', isOptional: true },
            { name: 'longitude', type: 'number', isOptional: true },
            { name: 'active', type: 'boolean' },
            { name: 'created_at', type: 'number' },
          ],
        }),
      ],
    },
  ],
});
