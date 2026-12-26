import { createServer } from "node:http";

// Both endpoints fall in short partial months. The graph fills missing days.
const contributions = [
  { date: "2025-12-30", count: 0, level: 0 },
  { date: "2027-01-01", count: 20, level: 4 },
];

createServer((request, response) => {
  if (request.url !== "/v4/MatejBendik?y=last") {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(JSON.stringify({ contributions }));
}).listen(3175, "127.0.0.1");
