const { test } = require("node:test");
const assert = require("node:assert/strict");
const { app } = require("./server");

test("health endpoint reports service status without exposing secrets", async (t) => {
 const server=app.listen(0); t.after(()=>server.close());
 const response=await fetch(`http://127.0.0.1:${server.address().port}/api/health`);
 assert.equal(response.status,200); const body=await response.json();
 assert.equal(body.ok,true); assert.equal(typeof body.configured,"boolean"); assert.equal("apiKey" in body,false);
});

test("extract endpoint rejects a missing image", async (t) => {
 const server=app.listen(0); t.after(()=>server.close());
 const response=await fetch(`http://127.0.0.1:${server.address().port}/api/extract`,{method:"POST",headers:{"Content-Type":"application/json"},body:"{}"});
 assert.equal(response.status,400);
});

test("extract endpoint rejects unsupported image types", async (t) => {
 const server=app.listen(0); t.after(()=>server.close());
 const response=await fetch(`http://127.0.0.1:${server.address().port}/api/extract`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({image:"aGVsbG8=",mime:"text/plain"})});
 assert.equal(response.status,415);
});

test("chat endpoint validates an empty question", async (t) => {
 const server=app.listen(0); t.after(()=>server.close());
 const response=await fetch(`http://127.0.0.1:${server.address().port}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:"  ",deadlines:[],history:[]})});
 assert.equal(response.status,400);
});
