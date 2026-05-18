const http = require("http");

const server = http.createServer((req, res) => {

  const { method, url } = req;

  console.log(`${method} ${url}`);

  if (method === "GET" && url === "/") {

    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        message: "Welcome to my first backend server",
      })
    );

  } else if (method === "GET" && url === "/about") {

    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
  JSON.stringify({
    page: "About Route",
    creator: "Your Name",
    role: "Future Full Stack Developer"
  })
);

  } else {

    res.writeHead(404, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        error: "Route not found",
      })
    );

  }

});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});