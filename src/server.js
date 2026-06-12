//This file is created to start the server and listen on a specific port.

import app from './app.js';
import dotenv from 'dotenv';

//This allows us to read environment variables from the .env file in whole express server.
dotenv.config();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})