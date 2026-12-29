const http=require('http'),fs=require('fs'),path=require('path');
const types={'.html':'text/html','.js':'text/javascript','.md':'text/plain'};
http.createServer((req,res)=>{ let f=req.url==='/'?'index.html':req.url.slice(1);
 const p=path.join(__dirname,f);
 if(!p.startsWith(__dirname)||!fs.existsSync(p)){res.writeHead(404);return res.end('not found');}
 res.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});
 fs.createReadStream(p).pipe(res); }).listen(8080,()=>console.log('http://localhost:8080'));
