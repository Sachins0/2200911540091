const axios = require('axios');
const { getAuthToken } = require('./auth/tokenProvider');
require('dotenv').config();

const VALID_LEVELS = ['debug', 'info', 'warn', 'error', 'fatal'];
const VALID_PACKAGES = [
  'cache', 'controller', 'cron_job', 'db', 'domain', 
  'handler', 'repository', 'route', 'service'
];

async function log(level, packageName, message) {
  if (!VALID_LEVELS.includes(level)) {
    console.error(`❌ Invalid level: ${level}. Valid: ${VALID_LEVELS.join(', ')}`);
    return;
  }
  
  if (!VALID_PACKAGES.includes(packageName)) {
    console.error(`❌ Invalid package: ${packageName}. Valid: ${VALID_PACKAGES.join(', ')}`);
    return;
  }

  try {
    const token = await getAuthToken();
    
    const payload = {
      stack: 'backend',
      level: level,
      package: packageName,
      message: message
    };

    const response = await axios.post(
      `${process.env.TEST_SERVER_BASE_URL}/logs`,
      payload,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.status === 200) {
      console.log(`✅ [${level.toUpperCase()}] ${packageName}: ${message}`);
    }
    
  } catch (error) {
    console.error('❌ Logging failed:', error.response?.data || error.message);
  }
}

const logger = {
  debug: (pkg, msg) => log('debug', pkg, msg),
  info: (pkg, msg) => log('info', pkg, msg),
  warn: (pkg, msg) => log('warn', pkg, msg),
  error: (pkg, msg) => log('error', pkg, msg),
  fatal: (pkg, msg) => log('fatal', pkg, msg)
};

module.exports = { log, logger };
