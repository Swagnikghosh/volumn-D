import express from "express"
import { getProducts, getProductDetail } from "./api/products.js"
import { getCachedData ,rateLimiter} from "./middleware/redis.js"
import { redis } from "./config/redis.js"
const app = express()

app.get("/", async (req, res) => {

 
  res.send("Hello world");
})
app.use(express.json());


app.get("/products",rateLimiter(10,60), getCachedData("products", "products"), async (req, res) => {
  const products = await getProducts();
  await redis.setex("products", 200, JSON.stringify(products.products));
  res.json(
    products
  );

})

app.get("/product/:id",rateLimiter(10,60), async (req, res) => {
  const id = req.params.id;
  const key = `product:${id}`
  let product = await redis.get(key);
  if (product) {
    return res.json({
      product: JSON.parse(product).product
    })
  }
  product = await getProductDetail(id);
  await redis.set(key, JSON.stringify(product));
  res.json({
    product: product.product
  })
})

app.post("/order",rateLimiter(10,60), async (req, res) => {
  const { id } = req.body;
  const key = `product:${id}`;

  await redis.del(key);

  return res.json({
    message: `Order placed successfully,product id:${id} is ordered`
  })


})

app.get("/order/:id",rateLimiter(10,60), async (req, res) => {
  const productId = req.params.id;
  return res.json({
    message: "Order placed successfully"
  })
})

app.listen(3000);
