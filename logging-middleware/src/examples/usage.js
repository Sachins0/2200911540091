const { logger } = require('../logger');

// Example: Express route handler
async function createUser(req, res) {
  try {
    await logger.info('handler', 'User creation request received');
    
    const userData = req.body;
    await logger.debug('controller', `Processing user: ${JSON.stringify(userData)}`);
    
    // Simulate database operation
    await logger.info('db', 'Connecting to user database');
    
    // Simulate business logic
    if (!userData.email) {
      await logger.warn('handler', 'Missing email in user data');
      return res.status(400).json({ error: 'Email required' });
    }
    
    await logger.info('service', 'User validation successful');
    await logger.info('handler', 'User created successfully');
    
    res.status(201).json({ message: 'User created', id: '12345' });
    
  } catch (error) {
    await logger.error('handler', `User creation failed: ${error.message}`);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function connectDatabase() {
  try {
    await logger.info('db', 'Initializing database connection');
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    await logger.info('db', 'Database connected successfully');
    return true;
    
  } catch (error) {
    await logger.fatal('db', `Database connection failed: ${error.message}`);
    throw error;
  }
}

async function processOrder(orderId) {
  await logger.debug('service', `Starting order processing for ID: ${orderId}`);
  
  try {
    await logger.info('service', 'Validating order data');
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    await logger.info('service', `Order ${orderId} processed successfully`);
    return { orderId, status: 'completed' };
    
  } catch (error) {
    await logger.error('service', `Order processing failed: ${error.message}`);
    throw error;
  }
}

module.exports = { createUser, connectDatabase, processOrder };
