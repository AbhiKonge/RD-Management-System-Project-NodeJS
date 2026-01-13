const pg = require('pg');
const pool = new pg.Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'SapDeal_emp',
  password: 'abhi1617',
  port: 5432, // default PostgreSQL port
});

module.exports = pool;
