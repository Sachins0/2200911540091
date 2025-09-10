const { logger } = require('./logger');

async function testAllLogLevels() {
  console.log('🧪 Testing all log levels...\n');
  
  // Test different levels and packages
  await logger.debug('controller', 'Debug message: Variable state check');
  await logger.info('handler', 'Info message: Request processed successfully');
  await logger.warn('cache', 'Warning message: Cache hit ratio below threshold');
  await logger.error('db', 'Error message: Connection timeout occurred');
  await logger.fatal('service', 'Fatal message: Critical system failure detected');
  
  console.log('\n✅ Logger test completed!');
}

async function testRealScenario() {
  console.log('\n🔄 Testing real application scenario...\n');
  

  await logger.info('handler', 'Application starting up');
  await logger.debug('db', 'Loading database configuration');
  await logger.info('db', 'Database connection established');
  

  await logger.info('route', 'Processing incoming API request');
  await logger.debug('controller', 'Validating request parameters');
  await logger.info('service', 'Business logic execution started');

  await logger.warn('cache', 'Cache miss for user data');
  await logger.error('repository', 'Failed to fetch user preferences');
  

  await logger.info('handler', 'Request completed successfully');
  
  console.log('\n✅ Real scenario test completed!');
}

// Run tests
async function runAllTests() {
  try {
    await testAllLogLevels();
    await testRealScenario();
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
}

runAllTests();
