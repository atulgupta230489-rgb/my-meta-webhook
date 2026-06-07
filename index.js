const express = require('express');
const app = express();
app.use(express.json());
app.get('/webhook', (req, res) => {
    res.send(req.query['hub.challenge']);
});
app.post('/webhook', (req, res) => {
    console.log(req.body);
    res.sendStatus(200);
});
app.listen(3000);
