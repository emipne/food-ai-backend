import { Router, Request, Response } from "express"
import { login, register } from "./auth.controller"
import { requireAuth } from "./auth.middleware"

const router = Router()

router.post("/register", register)
router.post("/login", login)

router.get("/me", requireAuth, (req: Request & { userId?: string }, res: Response) => {
  res.json({ userId: req.userId })
})

export default router
