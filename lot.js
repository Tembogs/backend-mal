import express from 'express'

const app = express()
let Port = 3000

app.get('/userinfo', (req, res) => {
  const {name, age} = req.query
  res.json({
    "name": 'john',
    "Age": age,
    "message": `Hello ${name}, you are ${age} years old!`
  })
})

app.listen(Port, () => {
  console.log(`App currently running on http://localhost:${Port}`)
})

