const http = require("http");
const url  = require("url");

const server = http.createServer((req, res) => {
    const parsedirl = url.parse(req.url, true);

    const path = parsedirl.pathname;
    const method = req.method;

    if(path === "/api/users" && method === "GET"){
        const users= [
            {id: 1, name: "Chari"},
            {id: 2, name: "Nuwa" },
        ];
    res.writeHead(200, {"Content-type" : "application/json"});
    res.end(JSON.stringify(users));
    } else if (path === "/apirest" && method === "POST"){
        let body = "";
        req.on("data", (chunk) =>{
            body += chunk.toString();
        });
        req.on("end", ()=> {
            const newPage = JSON.parse(bodyforpage);
            res.writeHead(201, {"content-type" : "application/json"});
            res.end(JSON.stringify(newPage));

        });
    }
});
process.on("uncaughtException", err => {
    console.error("Unhandled error:", err.message);
});


server.listen(5000, () =>{
    console.log("server listening on port 5000");
});