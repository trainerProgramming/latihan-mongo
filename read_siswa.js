const MongoClient = require("mongodb").MongoClient;
let url = "mongodb+srv://muhainun058:0601012000@gamelab-mongodb.vi6fqvr.mongodb.net/";

    MongoClient.connect(url, function(err, db) {
        if (err) throw err;
        var dbo = db.db("Sistem_Informasi_Akademik_Ainun");
        dbo.collection("Siswa").find().toArray(function(err, result) {
          if (err) throw err;
          console.log(result);
          db.close();
        });
      }); 
    