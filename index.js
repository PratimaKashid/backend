require('dotenv').config()
const express = require('express')

const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send("hello Express")
})

app.get('/twitter', (req, res) => {
    res.send("Pratima Chougule")
})

app.get("/login", (req, res) => {
    res.send("<h1>Pratima Ad</h1>")
})

app.listen(process.env.PORT, () => {
    console.log(`example app listening on port ${port}`);

})