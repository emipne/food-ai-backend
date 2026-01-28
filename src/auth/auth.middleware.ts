import jwt from "jsonwebtoken"
import { Request, Response, NextFunction } from "express"

export function requireAuth(req: Request & { userId?: string }, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header) return res.sendStatus(401)

  const token = header.split(" ")[1]

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!) as {
      userId: string
    }

    req.userId = payload.userId
    next()
  } catch {
    res.sendStatus(403)
  }
}
