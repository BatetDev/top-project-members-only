require('dotenv').config();
const bcrypt = require('bcrypt');
const pool = require('./pool');

const USERS = [
  {
    first: 'Ada',
    last: 'Lovelace',
    username: 'ada',
    member: true,
    admin: false,
  },
  {
    first: 'Grace',
    last: 'Hopper',
    username: 'grace',
    member: true,
    admin: false,
  },
  {
    first: 'Alan',
    last: 'Turing',
    username: 'alan',
    member: true,
    admin: true,
  },
  {
    first: 'Margaret',
    last: 'Hamilton',
    username: 'margaret',
    member: true,
    admin: true,
  },
  {
    first: 'Kurt',
    last: 'Godel',
    username: 'kurt',
    member: false,
    admin: false,
  },
];

async function seed() {
  const names = USERS.map((u) => u.username);
  await pool.query('DELETE FROM users WHERE username = ANY($1)', [names]);

  const hash = await bcrypt.hash('demo1234', 10);
  const ids = {};

  for (const u of USERS) {
    const { rows } = await pool.query(
      `INSERT INTO users
         (first_name, last_name, username, email, password_hash, is_member, is_admin)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id`,
      [
        u.first,
        u.last,
        u.username,
        `${u.username}@example.com`,
        hash,
        u.member,
        u.admin,
      ],
    );
    ids[u.username] = rows[0].id;
  }
  console.log('Seeded users:', ids);

  const MESSAGES = [
    {
      author: 'ada',
      hoursAgo: 48,
      title: 'The Analytical Engine',
      body: 'The Engine has no pretensions to originate anything. It can do whatever we know how to order it to perform.',
    },
    {
      author: 'alan',
      hoursAgo: 40,
      title: 'On computable numbers',
      body: 'Some problems are undecidable: no machine can determine, for every program, whether it will ever halt.',
    },
    {
      author: 'grace',
      hoursAgo: 30,
      title: 'The first compiler',
      body: 'Nobody believed programs could be written in English-like words. I built A-0 anyway, then A-1, then A-2.',
    },
    {
      author: 'margaret',
      hoursAgo: 24,
      title: 'Software engineering',
      body: 'I coined the term to give our work the legitimacy of engineering. Apollo guidance software had to be right the first time.',
    },
    {
      author: 'grace',
      hoursAgo: 18,
      title: 'The first actual bug',
      body: 'Found a moth in relay 70 of the Mark II. Taped it into the logbook: first actual case of bug being found.',
    },
    {
      author: 'kurt',
      hoursAgo: 12,
      title: 'Incompleteness',
      body: 'Either mathematics is too big for the human mind, or the human mind is more than a machine.',
    },
    {
      author: 'ada',
      hoursAgo: 6,
      title: 'Poetical science',
      body: 'Imagination is the discovering faculty. Analysis and imagination belong together in science.',
    },
    {
      author: 'alan',
      hoursAgo: 2,
      title: 'Can machines think?',
      body: 'Instead of asking whether machines think, ask whether they can imitate a human well enough to fool a judge.',
    },
  ];

  for (const m of MESSAGES) {
    await pool.query(
      `INSERT INTO messages (user_id, title, body, created_at)
     VALUES ($1, $2, $3, NOW() - ($4 * INTERVAL '1 hour'))`,
      [ids[m.author], m.title, m.body, m.hoursAgo],
    );
  }
  console.log(`Seeded ${MESSAGES.length} messages`);
}

seed()
  .catch(console.error)
  .finally(() => pool.end());
