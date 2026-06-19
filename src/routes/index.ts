import express from "express";
import produtos from "./produtos.js";
import alunos from "./alunos.js";
import ping from "./ping.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.send("API funcionando!");
});

router.use("/produtos", produtos);
router.use("/alunos", alunos);
router.use("/ping", ping);

export default router;