import { neon } from '@neondatabase/serverless';
import { readFile } from 'node:fs/promises';

const schema = process.argv[2] || 'schema.sql';
if (!['schema.sql', 'schema-java05.sql', 'schema-java09.sql', 'schema-java10-12.sql'].includes(schema)) throw new Error('Skema nuk njihet.');
if (!process.env.DATABASE_URL) throw new Error('Vendos DATABASE_URL vetëm në .env.local.');
const sql = neon(process.env.DATABASE_URL);
const content = await readFile(new URL(`../${schema}`, import.meta.url), 'utf8');
// Funksioni PL/pgSQL dërgohet i plotë, bashkë me pikëpresjet e trupit.
const functionStart = content.indexOf('CREATE OR REPLACE FUNCTION');
const ddl = functionStart < 0 ? content : content.slice(0, functionStart);
const statements = ddl.split(';').map(value => value.trim()).filter(Boolean);
if (functionStart >= 0) statements.push(content.slice(functionStart).trim());
await sql.transaction(statements.map(statement => sql.query(statement)));
console.log(`${schema}: u ekzekutuan ${statements.length} komanda me sukses.`);
