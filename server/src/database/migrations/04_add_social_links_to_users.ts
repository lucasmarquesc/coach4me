import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema.table('coaches', table => {
    table.string('instagram');
    table.string('linkedin');
  });
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.table('coaches', table => {
    table.dropColumn('instagram');
    table.dropColumn('linkedin');
  });
}

