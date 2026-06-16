const express = require ("express");
const app = express ();
const port = 3000;
require("dotenv").config();
const mongoose = require("mongoose");









app.listen (port, () => {
	console.log (`Server is running on port ${port}`);
});
const connectionString = process.env.CONNECT_STRING
	mongoose
	.connect(connectionString)
	.then(() => console.log("Connected to MongoDB"))
	.catch((err) => console.log(err));
//tawtaw16

