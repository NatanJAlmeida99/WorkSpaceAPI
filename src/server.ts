import express , {type Request, type Response} from "express"
const PORT = 3000;
const app = express()

app.get("/health", (req: Request, res: Response) => {
  res.status(200).send({status: "OK"})
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://locahost:${PORT}`)
})