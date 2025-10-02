import app from './app.js';
import { connectToDatabase } from './db/connection.js';

const port = process.env.PORT || 5000;

//connnection and listeners

connectToDatabase()
  .then(()=> {
    app.listen(port, () => {
    console.log('Server is running on http://localhost:5000');
    });
  })
  .catch((error) => {
    console.error('Error starting the server:', error);
  });
