import rlimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try {
      const result = await rlimit.limit("my-key");
  
      if (!result.success) {
        return res.status(429).json({
          message: "Too many requests",
        });
      }
  
      next();
    } catch (error) {
      console.error("rate limit error", error);
      next(error);
    }
  };

  export default rateLimiter