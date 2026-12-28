// MetaBricks Backend Configuration
module.exports = {
  PORT: process.env.PORT || 3001,
  OASIS_API_URL: process.env.OASIS_API_URL || 'http://oasisweb4.one',
  SITE_AVATAR_USERNAME: process.env.SITE_AVATAR_USERNAME || 'metabricks_admin',
  SITE_AVATAR_PASSWORD: process.env.SITE_AVATAR_PASSWORD || (process.env.SITE_AVATAR_PASSWORD || (() => { throw new Error('Set SITE_AVATAR_PASSWORD'); })())
};

