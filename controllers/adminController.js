const pool = require('../db/pool');

// GET /club/admin -> show the admin passcode form
exports.adminGet = (req, res) => {
  res.render('admin', { errors: [] });
};

// POST /club/admin -> check the admin passcode
exports.adminPost = async (req, res, next) => {
  // Wrong passcode: show the form again and stop
  if (req.body.passcode !== process.env.ADMIN_PASSCODE) {
    return res.status(400).render('admin', {
      errors: [{ msg: 'Passcode is incorrect' }],
    });
  }

  // Right passcode: make the logged-in user a member and an admin
  try {
    await pool.query(
      'UPDATE users SET is_member = true, is_admin = true WHERE id = $1',
      [req.user.id],
    );
    res.redirect('/');
  } catch (err) {
    next(err);
  }
};
