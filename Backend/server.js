const express = require('express');
const app = express();
const port = 3000;

const path = require('path');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use('/api/students', require('./routes/student'));


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});