import express, { Request, Response, NextFunction } from "express";

const app = express();

app.get("/", (req, res) => {
  res.json({
    "message": "hello"
  })
});

app.listen(3000, () => {
  console.log("listening at port 3000");
});
shflsdhfl;dslfhksdjfhskjfhskjfhasklgit