const axios = require('axios');
require('dotenv').config();

let tokenCache = {
  token: '',
  expiresAt: 0
};

async function getAuthToken() {
  const now = Math.floor(Date.now() / 1000);
  
  // Return cached token if still valid (with 30s buffer)
  if (tokenCache.token && now < tokenCache.expiresAt - 30) {
    return tokenCache.token;
  }


  try {
    console.log('Test Server Base URL:', process.env.ACCESS_CODE);
    const response = await axios.post(`${process.env.TEST_SERVER_BASE_URL}/auth`, {
      email: "sachins.ssingh0@gmail.com",      // Same as registration
      name: "Sachin Singh",                      // Same as registration
      rollNo: "2200911540091",                  // Same as registration
      accessCode: process.env.ACCESS_CODE,
      clientID: process.env.CLIENT_ID,
      clientSecret: process.env.CLIENT_SECRET
    });

    const { access_token, expires_in } = response.data;
    
    tokenCache = {
      token: access_token,
      expiresAt: now + expires_in
    };

    console.log('🔑 New auth token obtained');
    return access_token;
    
  } catch (error) {
    console.error('❌ Authentication failed:', error.response?.data || error.message);
    throw new Error(`Authentication failed: ${error.message}`);
  }
}

module.exports = { getAuthToken };
