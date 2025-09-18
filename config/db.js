const mongoose = require("mongoose");

async function dbconnectDB  () {

    try{
        await mongoose.connect("mongodb+srv://rameshmuthu01996_db_user:ramesh1996@taskflow.inusvue.mongodb.net/?retryWrites=true&w=majority&appName=taskflow" , {
            ssl: true,
            tlsAllowInvalidCertificates : false
        });
        console.log("Database connection established")

    } catch {
        console.log("Failed to connect Database");
    }
}
module. exports = dbconnectDB;