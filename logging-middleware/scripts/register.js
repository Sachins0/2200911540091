const axios = require('axios');
require('dotenv').config();

async function register() {
  try {
    const response = await axios.post(`${process.env.TEST_SERVER_BASE_URL}/register`, {
      email: "sachins.ssingh0@gmail.com",      
      name: "Sachin Singh",                    
      rollNo: "2200911540091",                
      githubUsername: "Sachins0", 
      mobileNo: "8318757137",
      accessCode: process.env.ACCESS_CODE
    });
    
    console.log('✅ Registration successful!');
    console.log('Response:', response.data);
    console.log('\n📋 Add these to your .env file:');
    console.log(`CLIENT_ID=${response.data.clientID}`);
    console.log(`CLIENT_SECRET=${response.data.clientSecret}`);
    
  } catch (error) {
    console.error('❌ Registration failed:');
    if (error.response?.data) {
      console.error('Server response:', error.response.data);
    } else {
      console.error('Error:', error.message);
    }
  }
}

register();
