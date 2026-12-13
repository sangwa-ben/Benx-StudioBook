import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Minimal .env loader; no third-party package required.
const envPath = path.join(__dirname, ".env");
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^(["'])(.*)\1$/, "$2");
  }
}
const PUBLIC = path.join(__dirname, "public");
const DATA = path.join(__dirname, "data");
const UPLOADS = path.join(DATA, "uploads");
const PORT = Number(process.env.PORT || 8000);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin";
const MAX_BODY = 9 * 1024 * 1024;

for (const dir of [DATA, UPLOADS]) fs.mkdirSync(dir, { recursive: true });
const DB = path.join(DATA, "bookings.json");
if (!fs.existsSync(DB)) fs.writeFileSync(DB, "[]");

const packages = {
  photoshoot: [
    { id: "portrait-1h", name: "Portrait Session", hours: 1, price: 50000, description: "A focused portrait session." },
    { id: "photoshoot-2h", name: "Standard Photoshoot", hours: 2, price: 80000, description: "More time for outfit and location changes." },
    { id: "photoshoot-3h", name: "Extended Photoshoot", hours: 3, price: 120000, description: "Extra time for a fuller creative session." }
  ],
  rental: [
    { id: "rental-1h", name: "Studio – 1 Hour", hours: 1, price: 30000, description: "Studio access for your own session." },
    { id: "rental-2h", name: "Studio – 2 Hours", hours: 2, price: 55000, description: "Two hours of studio access." },
    { id: "rental-3h", name: "Studio – 3 Hours", hours: 3, price: 75000, description: "Three hours of studio access." }
  ]
};

function readBookings() { try { return JSON.parse(fs.readFileSync(DB, "utf8")); } catch { return []; } }
function saveBookings(rows) { fs.writeFileSync(DB, JSON.stringify(rows, null, 2)); }
function send(res, status, data, headers={}) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", ...headers });
  res.end(JSON.stringify(data));
}
function parseCookies(req) {
  return Object.fromEntries((req.headers.cookie || "").split(";").map(x => x.trim()).filter(Boolean).map(x => {
    const i=x.indexOf("="); return [x.slice(0,i), decodeURIComponent(x.slice(i+1))];
  }));
}
function readBody(req) {
  return new Promise((resolve,reject)=>{
    let chunks=[], size=0;
    req.on("data", c=>{ size+=c.length; if(size>MAX_BODY){ reject(new Error("Upload too large. Maximum is 8 MB.")); req.destroy(); } else chunks.push(c); });
    req.on("end",()=>resolve(Buffer.concat(chunks)));
    req.on("error",reject);
  });
}
function parseMultipart(buf, boundary) {
  const out={}; const raw=buf.toString("latin1");
  for (const part of raw.split("--"+boundary).slice(1,-1)) {
    const cut=part.indexOf("\r\n\r\n"); if(cut<0) continue;
    const head=part.slice(0,cut), body=part.slice(cut+4).replace(/\r\n$/,"");
    const name=(head.match(/name="([^"]+)"/)||[])[1]; if(!name) continue;
    const filename=(head.match(/filename="([^"]*)"/)||[])[1];
    if(filename) {
      const mime=(head.match(/Content-Type:\s*([^\r\n]+)/i)||[])[1]||"";
      out[name]={ filename, mime, data:Buffer.from(body,"latin1") };
    } else out[name]=Buffer.from(body,"latin1").toString("utf8");
  }
  return out;
}
function isAdmin(req) {
  const token=parseCookies(req).studio_admin;
  return token && sessions.has(token);
}
const sessions = new Set();
const mimeTypes={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"text/javascript; charset=utf-8",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".jpeg":"image/jpeg",".webp":"image/webp"};
function staticFile(req,res) {
  const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);
  const relative=pathname==="/"?"index.html":pathname.replace(/^\/+/,"");
  const target=path.resolve(PUBLIC,relative);
  if(!target.startsWith(PUBLIC+path.sep) && target!==PUBLIC) { res.writeHead(403); return res.end("Forbidden"); }
  fs.readFile(target,(err,data)=>{
    if(err){res.writeHead(404);return res.end("Not found");}
    res.writeHead(200,{"Content-Type":mimeTypes[path.extname(target)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});
    res.end(data);
  });
}
const server=http.createServer(async(req,res)=>{
  try {
    const url=new URL(req.url,"http://localhost");
    if(req.method==="GET" && url.pathname==="/api/packages") return send(res,200,{packages});
    if(req.method==="GET" && url.pathname==="/api/availability") {
      const date=url.searchParams.get("date");
      if(!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return send(res,400,{error:"Choose a valid date."});
      const rows=readBookings().filter(b=>b.date===date && !["cancelled","rejected"].includes(b.status));
      const slots=[];
      for(let h=9;h<=18;h++) for(const m of [0,30]) {
        if(h===18 && m===30) continue;
        const time=`${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}`;
        if(!rows.some(b=>timeOverlaps(time,b.startTime,b.hours))) slots.push(time);
      }
      return send(res,200,{slots});
    }
    if(req.method==="POST" && url.pathname==="/api/bookings") {
      const ct=req.headers["content-type"]||"";
      if(!ct.includes("multipart/form-data")) return send(res,400,{error:"Submit the booking form with the deposit screenshot."});
      const boundary=(ct.match(/boundary=(?:"([^"]+)"|([^;]+))/)||[]).slice(1).find(Boolean);
      const body=parseMultipart(await readBody(req),boundary);
      const {service,packageId,date,startTime,fullName,phone,email,notes}=body;
      const selected=(packages[service]||[]).find(p=>p.id===packageId);
      if(!selected || !date || !startTime || !fullName?.trim() || !phone?.trim()) return send(res,400,{error:"Complete all required booking details."});
      const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date)
        && !Number.isNaN(Date.parse(date + "T00:00:00Z"))
        && new Date(date + "T00:00:00Z").toISOString().slice(0, 10) === date;
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
      if (!validDate || date < today) return send(res,400,{error:"Choose today or a future date."});
      if(!/^([01]\d|2[0-3]):(00|30)$/.test(startTime) || startTime<"09:00" || startTime>="18:00") return send(res,400,{error:"Choose a start time between 9:00 AM and 5:30 PM."});
      const proof=body.depositProof;
      if(!proof || !proof.data?.length || !/^image\/(png|jpeg|webp)$/.test(proof.mime)) return send(res,400,{error:"Upload a PNG, JPG or WEBP screenshot of your deposit."});
      if(proof.data.length>8*1024*1024) return send(res,400,{error:"Screenshot must be smaller than 8 MB."});
      const rows=readBookings();
      if(rows.some(b=>b.date===date && !["cancelled","rejected"].includes(b.status) && intervalsOverlap(startTime,selected.hours,b.startTime,b.hours))) return send(res,409,{error:"That time is no longer available. Please choose another time."});
      const id="BX-"+Date.now().toString().slice(-8);
      const ext=proof.mime==="image/png"?".png":proof.mime==="image/webp"?".webp":".jpg";
      const filename=id+ext;
      fs.writeFileSync(path.join(UPLOADS,filename),proof.data);
      const booking={id,service,serviceLabel:service==="photoshoot"?"Photoshoot":"Studio Rental",packageId,packageName:selected.name,hours:selected.hours,price:selected.price,deposit:Math.ceil(selected.price/2),balance:selected.price-Math.ceil(selected.price/2),date,startTime,fullName:fullName.trim(),phone:phone.trim(),email:(email||"").trim(),notes:(notes||"").trim(),proof:filename,status:"pending",createdAt:new Date().toISOString(),paymentNote:"50% deposit submitted for staff review; balance due at the venue."};
      rows.push(booking);saveBookings(rows);
      return send(res,201,{message:"Booking request submitted. Staff will review your deposit screenshot and confirm your session.",bookingId:id});
    }
    if(req.method==="POST" && url.pathname==="/api/admin/login") {
      const body=JSON.parse((await readBody(req)).toString("utf8")||"{}");
      if(body.password!==ADMIN_PASSWORD) return send(res,401,{error:"Incorrect admin password."});
      const token=crypto.randomBytes(24).toString("hex");sessions.add(token);
      return send(res,200,{ok:true},{ "Set-Cookie":`studio_admin=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=28800` });
    }
    if(req.method==="POST" && url.pathname==="/api/admin/logout") {
      const token=parseCookies(req).studio_admin;sessions.delete(token);
      return send(res,200,{ok:true},{ "Set-Cookie":"studio_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0" });
    }
    if(url.pathname.startsWith("/api/admin/")) {
      if(!isAdmin(req)) return send(res,401,{error:"Admin login required."});
      if(req.method==="GET" && url.pathname==="/api/admin/bookings") return send(res,200,{bookings:readBookings().sort((a,b)=>b.createdAt.localeCompare(a.createdAt))});
      const match=url.pathname.match(/^\/api\/admin\/bookings\/([^/]+)\/status$/);
      if(req.method==="PATCH" && match) {
        const body=JSON.parse((await readBody(req)).toString("utf8")||"{}");
        if(!["confirmed","rejected","completed","cancelled"].includes(body.status)) return send(res,400,{error:"Invalid booking status."});
        const rows=readBookings(), booking=rows.find(b=>b.id===match[1]);
        if(!booking) return send(res,404,{error:"Booking not found."});
        booking.status=body.status;booking.updatedAt=new Date().toISOString();saveBookings(rows);
        return send(res,200,{booking});
      }
      const proofMatch=url.pathname.match(/^\/api\/admin\/bookings\/([^/]+)\/proof$/);
      if(req.method==="GET" && proofMatch) {
        const booking=readBookings().find(b=>b.id===proofMatch[1]);if(!booking)return send(res,404,{error:"Not found"});
        const p=path.join(UPLOADS,path.basename(booking.proof));return fs.readFile(p,(e,d)=>{if(e){res.writeHead(404);return res.end("Not found");}res.writeHead(200,{"Content-Type":mimeTypes[path.extname(p)]||"application/octet-stream","Cache-Control":"no-store"});res.end(d);});
      }
    }
    if(req.method==="GET") return staticFile(req,res);
    return send(res,404,{error:"Route not found."});
  } catch(e) {
    if(!res.headersSent) send(res,500,{error:e.message||"Unexpected server error."});
  }
});
function minutes(t){const [h,m]=t.split(":").map(Number);return h*60+m;}
function intervalsOverlap(a,ah,b,bh){return minutes(a)<minutes(b)+bh*60 && minutes(b)<minutes(a)+ah*60;}
function timeOverlaps(t,hours,start,duration){return intervalsOverlap(t,hours,start,duration);}
server.listen(PORT,()=>console.log(`Benx Artistic StudioBook running at http://localhost:${PORT}`));
