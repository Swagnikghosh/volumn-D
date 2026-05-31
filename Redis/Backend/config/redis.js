import Redis from "ioredis";

export const redis = new Redis({
  username: "default",
  password: "vzPVOYq4p6G9FvK3P7mzR2za2pF8d3ks",
  host: "redis-12323.c62.us-east-1-4.ec2.cloud.redislabs.com",
  port: 12323,
});

redis.on("connect", () => {
  console.log("Redis connected");
});
