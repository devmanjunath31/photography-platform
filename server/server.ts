import { app } from './app';
import connectDB from './src/utils/db';
require('dotenv').config();

//create server;

app.listen(process.env.PORT, () => {
    console.log("Server started");
    connectDB();
})
