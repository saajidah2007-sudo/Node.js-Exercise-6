import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT
})

import express from 'express';

const app = express();

app.use(express.json());   

//a. that returns all the employees in the database.

app.get('/employees', async (req, res) => {
  let [rows] = await pool.query('SELECT * FROM pick_n_steal.employees')
  res.json(rows)
});

// b. that returns a single employee based on its primary key.

app.get('/employees/:employee_id', async (req, res) => {
  const {employee_id} = req.params;

  let [rows] = await pool.query('SELECT * FROM pick_n_steal.employees WHERE employee_id= ?',
    [employee_id]
  );
  res.json(rows)
});

// c. that inserts a new employee within the database.

app.post('/employees', async (req, res) => {
  
  await pool.query ("INSERT INTO `pick_n_steal`.`employees` (`employee_id`, `first_name`, `last_name`, `email`, `phone_number`, `salary`, `department_id`) VALUES ('5', 'Zahraa', 'Wongsajaem', 'zahraa.wongsajaem@example.com', '555-7524', '85000.00', '2')"
  );
  let [rows] = await pool.query('SELECT * FROM pick_n_steal.employees')
  res.json(rows)
});

// d. that deletes an employee based on its primary key. 

app.delete('/employees/employee_id', async (req, res) => {
  const {employee_id} = req.params;

  let [rows] = await pool.query('DELETE FROM `pick_n_steal`.`employees` WHERE `employee_id` = ?',[employee_id]

  );
  res.json(rows)
});

// e. that removes all employees. 

app.delete('/employees', async (req, res) =>{

  await pool.query(
    'DELETE FROM pick_n_steal.employees'
  );
  let [rows] = await pool.query(
    'SELECT * FROM pick_n_steal.employees'
  );
  res.json(rows);
});

// f. COMPULSORY BONUS QUESTION:: Create a route that returns all employees that 
// are part of the department in South Africa. 

app.get ('/employees/:department_id', async (req, res) => {
  const {department_id} = req.params;
  const [rows] =  await pool.query(
    "SELECT * FROM  employees WHERE department_id = ?", [department_id]
  );
  res.json(rows)
});

const PORT = 3030;

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});