const cors = require("cors");
const express = require("express");
const mysql = require("./mysql");

const app = express(); // 서버
app.use(express.json());
app.use(cors());

// 서버 실행
app.listen(3000, () => {
  console.log("http://localhost:3000 서버 실행 중");
});

// / 라우팅 정보 등록
app.get("/", (req, resp) => {
  resp.send("/ root 경로");
});

// get 방식으로 글 목록 조회
app.get("/api/boardList", async (req, resp) => {
  const result = await mysql.execute("select * from t_board", []);
  resp.send(result);
});

// 댓글 등록
app.post("/api/comment", async (req, resp) => {
  let data = req.body.param;
  const result = await mysql.execute("insert into t_comment set ?", data);
  resp.send(result);
});

// 댓글 목록
app.get("/api/commentList/:bno", async (req, resp) => {
  let data = req.params.bno;
  const result = await mysql.execute(
    "select no, writer, content, DATE_FORMAT(created_date, '%Y-%m-%d') AS created_date,bno from t_comment where bno = ?",
    data
  );
  resp.send(result);
});

// 게시글 당 댓글 수
app.get("/api/commentCnt", async (req, resp) => {
  const result = await mysql.execute(
    `select no, title, writer, content, DATE_FORMAT(created_date, '%Y-%m-%d') AS created_date,
       (select count(1) from t_comment where bno = b.no) cnt
    from t_board b;`,
    []
  );
  resp.send(result);
});

// 게시글 등록
app.post("/api/regBoard", async (req, resp) => {
  const data = req.body;
  const result = await mysql.execute("insert into t_board set ?", data);
  resp.send(result);
});

// 게시글 상세 조회
app.get("/api/boardDetail/:no", async (req, resp) => {
  let data = req.params.no;
  console.log(data);
  const result = await mysql.execute(
    "select no, title, writer, content, DATE_FORMAT(created_date, '%Y-%m-%d') AS created_date from t_board where no = ?",
    data
  );
  resp.send(result);
});
