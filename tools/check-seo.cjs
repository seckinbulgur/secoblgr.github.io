const fs=require('node:fs'),assert=require('node:assert/strict');
const read=p=>fs.readFileSync(p,'utf8');
const base='https://'+read('CNAME').trim();
const urls=[...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
const titles=new Set(),descs=new Set(),edges=new Map();
const file=url=>new URL(url).pathname.slice(1)+'index.html';
assert(read('robots.txt').includes('Sitemap: '+base+'/sitemap.xml'));
assert.equal(new Set(urls).size,urls.length);
for(const url of urls){
 const html=read(file(url)),get=r=>{const m=html.match(r);assert(m,url+' '+r);return m[1]};
 assert.equal(get(/rel="canonical" href="([^"]+)"/),url);
 assert.equal(get(/property="og:url" content="([^"]+)"/),url);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,url);
 assert(!html.includes('noindex'));
 const title=get(/<title>(.+?)<\/title>/),desc=get(/name="description" content="([^"]+)"/);
 assert(!titles.has(title)&&!descs.has(desc),url);titles.add(title);descs.add(desc);
 assert.equal(get(/property="og:title" content="([^"]+)"/),title);
 assert.equal(get(/property="og:description" content="([^"]+)"/),desc);
 const graph=JSON.parse(get(/ld\+json">([\s\S]*?)<\/script>/))['@graph'];
 assert(graph.some(x=>x.url===url),url);
 const ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(ids).size,ids.length,url);
 for(const m of html.matchAll(/hreflang="[^"]+" href="([^"]+)"/g)) assert(read(file(m[1])).includes('href="'+url+'"'),m[1]);
 const links=new Set();edges.set(url,links);
 for(const m of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)){
 const u=new URL(m[1],url),target=u.pathname.slice(1)+(u.pathname.endsWith('/')?'index.html':'');
 assert(fs.existsSync(target),url+' '+target);
 if(u.hash)assert(read(target).includes('id="'+u.hash.slice(1)+'"'),url+' '+m[1]);
 if(target.endsWith('index.html'))links.add(base+u.pathname);
 }
 console.log(url,title.length,desc.length);
}
const seen=new Set([base+'/']);
for(const url of seen)for(const target of edges.get(url))seen.add(target);
assert.deepEqual(seen,new Set(urls));
console.log('OK',urls.length);
