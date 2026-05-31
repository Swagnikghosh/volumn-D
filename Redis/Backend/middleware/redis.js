import { redis } from "../config/redis.js";

export const getCachedData = (key, responseKey = "data") => async (req, res, next) => {
  let data = await redis.get(key);

  if (data) {
    console.log("GET FROM CACHE");
    data = JSON.parse(data);
    return res.json({
      [responseKey]: data,
    });
  }

  next();
};

export const rateLimiter=(timer,limit) =>async (req,res,next)=>{
   const clientIp = req.headers["x-forwarded-for"] || req.socket.remoteAddress;
  
    const requestCount = await redis.incr(`${clientIp}:request_count`);
    const key=`${clientIp}:request_count`
    if (requestCount == 1) {
      await redis.expire(key, timer);
    }
  
    if (requestCount > limit) {
      return res.status(429).send("Too many request");
    }

    next();
}
