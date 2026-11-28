// imports dependencies
import { Router } from "express";

// local file dependencies
import { getAllUsers } from "../services/users.service.js";

const router = Router();
const { SUCCESS, NOT_FOUND, SERVER_ERR } = process.env;

router.get("/get-all-users/:records", (req, res) => {
  getAllUsers(req, res);
});

export default router;
