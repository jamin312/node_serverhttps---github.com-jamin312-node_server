const mysql = require("mysql2");

// connection pool
const pool = mysql.createPool({
  host: "127.0.0.1",
  port: 3306,
  user: "dev01",
  password: "dev01",
  database: "dev",
  connectionLimit: 10,
});

// 코드의 반복성 줄이기 위해 함수 생성
function execute(sql, param) {
  return new Promise((resolve, reject) => {
    pool.getConnection((err, connection) => {
      if (err) {
        return reject("DB Error!");
      } // connection error
      connection.query(sql, param, (queryErr, results) => {
        connection.release();
        if (queryErr) {
          return reject("query Error!");
        } // query error
        resolve(results); // success
      });
    });
  });
}

module.exports = {
  execute,
};
