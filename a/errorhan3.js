
const MongoClient = require('mongodb').MongoClient;
const url = "mongodb://localhost/TestDB";
MongoClient.connect(url)
    .then(function (db) {
        db.collection('test').updateOne(
            { "Name": "Joe" },
            {
                $set: { "Name": "Beck" }
            }
        );
    })
    .catch(error => console.log(error.message));