import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import rateLimit from "../Upstash/Upstash.js";
const RateLimiter = async (req, res, next) => {
  try {
    const { success } = await rateLimit.limit(req.ip);
    if (!success) return res.status(429).json({ message: "Too Many Request" });
    next();
  } catch (error) {
    console.error("Rate Limiit error is : ", error);
    next(error);
  }
};
export default RateLimiter;
