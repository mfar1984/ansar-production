"use strict";(()=>{var a={};a.id=24643,a.ids=[24643],a.modules={3498:a=>{a.exports=require("mysql2/promise")},3557:(a,b,c)=>{c.d(b,{$3:()=>g,J9:()=>j,O4:()=>l,OC:()=>f,OD:()=>h,QU:()=>m,Sj:()=>k,ah:()=>n,oS:()=>i});var d=c(88251),e=c(63415);async function f(a,b){let c=await (0,e.iT)(a);return c||(b.status(401).json({success:!1,error:"Your session is invalid or has expired. Please sign in again."}),null)}function g(a,b,c){return(0,e.$3)(a,b,c)}function h(a,b,c,d){return!!g(a,c,d)||(b.status(403).json({success:!1,error:`You do not have permission for this: ${c}_${d}`}),!1)}function i(a,b){let c=[],d=[];for(let[e,f]of Object.entries(b))e in a&&(c.push(`\`${e}\` = ?`),d.push(function(a,b){if(void 0===b)return null;if("bool"===a)return+(!0===b||1===b||"1"===b||"true"===b);if("number"===a){if(null===b||""===b)return null;let a=Number(b);return Number.isFinite(a)?a:null}if("json"===a){if(null===b||""===b)return null;if("string"==typeof b)return b;try{return JSON.stringify(b)}catch{return null}}if(null===b)return null;let c=String(b);return""===c?null:c}(f,a[e])));return 0===c.length?null:{clause:c.join(", "),values:d}}function j(a){let b=a.body;if(!b)return{};if("string"==typeof b)try{return JSON.parse(b)}catch{return{}}return"object"==typeof b?b:{}}async function k(){let a=await (0,d.P)("SELECT * FROM system_settings WHERE id = 1");return a.length>0?a[0]:(await (0,d.P)("INSERT INTO system_settings (id) VALUES (1)"),(await (0,d.P)("SELECT * FROM system_settings WHERE id = 1"))[0]||{})}async function l(){let a=await (0,d.P)("SELECT * FROM integrations WHERE id = 1");return a.length>0?a[0]:(await (0,d.P)("INSERT INTO integrations (id) VALUES (1)"),(await (0,d.P)("SELECT * FROM integrations WHERE id = 1"))[0]||{})}function m(a,b){let c={...a};for(let a of b){let b=c[a];c[`${a}_set`]="string"==typeof b&&b.length>0,c[a]=""}return c}function n(a,b){let c={...a};for(let a of b)a in c&&(""===c[a]||null===c[a]||void 0===c[a])&&delete c[a];return c}},11163:(a,b,c)=>{function d(a){let b=Number(a);return Number.isInteger(b)&&b>0?b:null}c.d(b,{Z7:()=>e,kC:()=>d,m6:()=>f});let e="m.batch_id = ?";function f(a,b){return`${b} — ${a}`.slice(0,200)}},57381:(a,b,c)=>{c.r(b),c.d(b,{config:()=>v,default:()=>u,handler:()=>x});var d={};c.r(d),c.d(d,{default:()=>r});var e=c(29046),f=c(8667),g=c(33480),h=c(86435),i=c(88251),j=c(3557),k=c(96543),l=c(95514),m=c(92102),n=c(11163),o=c(93139);let p={internal:"asset_maintenance",external:"asset_external_maintenance"},q=`a.holder = ?
                AND a.status NOT IN ('disposed', 'lost')`;async function r(a,b){let c=await (0,j.OC)(a,b);if(!c)return;b.setHeader("Cache-Control","no-store");let d=String(a.query.holder||"internal");if(!l.F7.includes(d))return b.status(400).json({success:!1,error:"Unknown register."});let e=p[d];try{if("GET"!==a.method)return b.setHeader("Allow","GET"),b.status(405).json({success:!1,error:"Method not allowed"});if(!(0,j.OD)(c,b,e,"view"))return;if("1"===String(a.query.options||"")){let[a,c]=await Promise.all([(0,i.P)(`SELECT a.id, a.asset_no, a.name, a.category, a.location, a.site_name
             FROM assets a
            WHERE ${q}
            -- By NAME. asset_no is a 12-character random ID now, and this is the searchable checkbox
            -- list a service round is built from: two hundred rows in random order is unusable.
            -- NO BACKTICKS: this statement is a template literal.
            ORDER BY a.name ASC, a.id ASC`,[d]),(0,i.P)(`SELECT id, vendor_no, name FROM vendors
            WHERE status = 'active' AND kind = 'company'
            ORDER BY name ASC`)]),e=await (0,m.g)();return b.status(200).json({success:!0,assets:a,vendors:c,repair_categories:e})}let f=["a.holder = ?"],g=[d],h=async a=>(await (0,i.P)("SELECT id FROM asset_repair_categories WHERE name = ? LIMIT 1",[a])).length>0,l=(0,k.gx)(a.query.kind,60);if(l){if(!await h(l))return b.status(400).json({success:!1,error:"Unknown service kind."});f.push("m.kind = ?"),g.push(l)}let p=(0,k.gx)(a.query.state,20);"overdue"===p?f.push(`${(0,o.s)("m","sf")} AND m.next_due < CURDATE()`):"due_30"===p?f.push(`${(0,o.s)("m","sf")} AND m.next_due >= CURDATE() AND m.next_due <= DATE_ADD(CURDATE(), INTERVAL 30 DAY)`):"scheduled"===p?f.push("m.next_due IS NOT NULL"):"unscheduled"===p&&f.push("m.next_due IS NULL");let r=(0,k.gx)(a.query.from,10);r&&(f.push("m.service_date >= ?"),g.push(r));let s=(0,k.gx)(a.query.to,10);s&&(f.push("m.service_date <= ?"),g.push(s));let t=(0,k.gx)(a.query.q,120);if(t){f.push("(a.asset_no LIKE ? OR a.name LIKE ? OR m.summary LIKE ? OR m.performed_by LIKE ? OR v.name LIKE ?)");let a=`%${t}%`;g.push(a,a,a,a,a)}let u=(0,n.kC)(a.query.round);if(void 0!==a.query.round&&null===u)return b.status(400).json({success:!1,error:"That round is not a valid reference."});null!==u&&(f.push(n.Z7),g.push(u));let v=`WHERE ${f.join(" AND ")}`,w=Math.max(1,Number(a.query.page)||1),x=Math.min(100,Math.max(1,Number(a.query.per_page)||100)),y=(w-1)*x,z=async()=>{let a=await (0,i.P)(`SELECT
           (SELECT COUNT(DISTINCT a2.id)
              FROM assets a2
              JOIN asset_maintenance m2 ON m2.asset_id = a2.id
             WHERE a2.holder = ? AND ${(0,o.s)("m2","d2")}
               AND m2.next_due < CURDATE())                                    AS overdue_assets,
           (SELECT COUNT(DISTINCT a3.id)
              FROM assets a3
              JOIN asset_maintenance m3 ON m3.asset_id = a3.id
             WHERE a3.holder = ? AND ${(0,o.s)("m3","d3")}
               AND m3.next_due >= CURDATE()
               AND m3.next_due <= DATE_ADD(CURDATE(), INTERVAL 30 DAY))        AS due_30_assets,
           (SELECT COUNT(*)
              FROM asset_maintenance m4
              JOIN assets a4 ON a4.id = m4.asset_id
             WHERE a4.holder = ? AND YEAR(m4.service_date) = YEAR(CURDATE()))  AS services_ytd,
           (SELECT COALESCE(SUM(m5.cost), 0)
              FROM asset_maintenance m5
              JOIN assets a5 ON a5.id = m5.asset_id
             WHERE a5.holder = ? AND YEAR(m5.service_date) = YEAR(CURDATE()))  AS cost_ytd,
           (SELECT COUNT(*)
              FROM asset_maintenance m6
              JOIN assets a6 ON a6.id = m6.asset_id
             WHERE a6.holder = ?)                                             AS all_records`,[d,d,d,d,d]);return{overdue_assets:Number(a[0]?.overdue_assets||0),due_30_assets:Number(a[0]?.due_30_assets||0),services_ytd:Number(a[0]?.services_ytd||0),cost_ytd:Number(a[0]?.cost_ytd||0),all_records:Number(a[0]?.all_records||0)}};if("1"===String(a.query.ids||"")){let a=await (0,i.P)(`SELECT DISTINCT m.asset_id
           FROM asset_maintenance m
           JOIN assets a       ON a.id = m.asset_id
           LEFT JOIN vendors v ON v.id = m.vendor_id
           ${v}`,g);return b.status(200).json({success:!0,asset_ids:a.map(a=>Number(a.asset_id))})}if("1"===String(a.query.group||"")){let a=await (0,i.P)(`SELECT m.batch_id,
                b.title,
                b.recorded_by                                 AS batch_by,
                DATE_FORMAT(b.created_at, '%Y-%m-%d %H:%i')   AS created_at,
                MIN(m.kind)                                   AS kind,
                COUNT(DISTINCT m.kind)                        AS kinds,
                DATE_FORMAT(MIN(m.service_date), '%Y-%m-%d')  AS service_date,
                DATE_FORMAT(MAX(m.service_date), '%Y-%m-%d')  AS service_date_max,
                COUNT(DISTINCT m.service_date)                AS dates,
                MIN(a.client_id)                              AS client_id,
                COUNT(DISTINCT a.client_id)                   AS clients,
                MAX(cu.company_name)                          AS client_name,
                COUNT(*)                                      AS records,
                COUNT(DISTINCT m.asset_id)                    AS assets,
                COUNT(DISTINCT a.site_id)                     AS sites,
                MIN(a.site_name)                              AS site_name,
                MIN(a.asset_no)                               AS first_asset_no,
                -- ── ONLY MEANINGFUL WHEN THE assets COUNT IS 1 ──
                --
                -- A round of one unit is the ordinary shape of a REPAIR, and for that row the
                -- photograph is the unit's, exactly as on every other screen. Across several units
                -- these two are MIN() over a set and can even come from DIFFERENT rows, so the screen
                -- reads them only when that count is 1. Do not use them otherwise.
                --
                -- No backticks anywhere in this comment: the whole statement is a TEMPLATE LITERAL, so
                -- one closes the string and tsc reports "',' expected" on this line.
                MIN(a.id)                                     AS first_asset_id,
                MIN(a.photo_path)                             AS first_photo_path,
                COUNT(DISTINCT m.performed_by)                AS engineers,
                MIN(m.performed_by)                           AS performed_by,
                COUNT(DISTINCT m.vendor_id)                   AS vendor_count,
                MIN(m.vendor_id)                              AS vendor_id,
                MIN(v.name)                                   AS vendor_name,
                SUM(m.cost IS NOT NULL)                       AS costed,
                SUM(m.cost)                                   AS cost_total,
                SUM(m.next_due IS NOT NULL)                   AS scheduled,
                DATE_FORMAT(MIN(m.next_due), '%Y-%m-%d')      AS next_due_min,
                DATE_FORMAT(MAX(m.next_due), '%Y-%m-%d')      AS next_due_max,
                -- The earliest next-due date in the round that is still OWED. NULL when every
                -- scheduled unit has been serviced again since, and that is what stops the row
                -- reading as overdue for a visit that was carried out.
                DATE_FORMAT(MIN(CASE WHEN ${(0,o.s)("m","so")}
                                     THEN m.next_due END), '%Y-%m-%d') AS next_due_open,
                COUNT(DISTINCT m.summary)                     AS summaries,
                MIN(m.summary)                                AS summary,
                COUNT(DISTINCT m.ticket_id)                   AS tickets,
                (SELECT COUNT(*) FROM asset_service_batch_files f
                  WHERE f.batch_id = m.batch_id)              AS files
           FROM asset_maintenance m
           JOIN assets a                 ON a.id = m.asset_id
           JOIN asset_service_batches b  ON b.id = m.batch_id
           LEFT JOIN vendors v           ON v.id = m.vendor_id
           LEFT JOIN client_users cu     ON cu.id = a.client_id
           ${v}
          GROUP BY m.batch_id, b.title, b.recorded_by, b.created_at
          ORDER BY MAX(m.service_date) DESC, m.batch_id DESC
          LIMIT ${x} OFFSET ${y}`,g),c=await (0,i.P)(`SELECT COUNT(*) AS total FROM (
           SELECT 1
             FROM asset_maintenance m
             JOIN assets a                ON a.id = m.asset_id
             JOIN asset_service_batches b ON b.id = m.batch_id
             LEFT JOIN vendors v          ON v.id = m.vendor_id
             ${v}
            GROUP BY m.batch_id
         ) g`,g),d=a.map(a=>({...a,round_key:Number(a.batch_id)}));return b.status(200).json({success:!0,data:d,page:w,per_page:x,total:Number(c[0]?.total||0),summary:await z()})}let A=await (0,i.P)(`SELECT m.id, m.asset_id, m.kind,
              -- DATE_FORMAT on every date. mysql2 returns a Date and serialising it converts to
              -- UTC, which at UTC+8 reports the previous day — a service due today would read as
              -- overdue yesterday.
              DATE_FORMAT(m.service_date, '%Y-%m-%d') AS service_date,
              DATE_FORMAT(m.next_due, '%Y-%m-%d')     AS next_due,
              -- 1 while the next-due date is still owed, 0 once a later service of the same kind
              -- has been recorded. The badge reads it, so a kept promise is not shown as overdue.
              ${(0,o.s)("m","so")}            AS due_open,
              m.performed_by, m.vendor_id, m.cost, m.ticket_id, m.summary, m.recorded_by,
              a.asset_no, a.name AS asset_name, a.category, a.status AS asset_status,
              -- The cover photograph. One record is one service on one unit, so this is well defined
              -- here in a way it is not on the ROUNDS list above: that one groups by batch and takes
              -- MIN(a.asset_no) across every unit in the round.
              a.photo_path,
              a.location, a.site_name,
              v.name AS vendor_name,
              t.ticket_no
         FROM asset_maintenance m
         JOIN assets a           ON a.id = m.asset_id
         LEFT JOIN vendors v     ON v.id = m.vendor_id
         LEFT JOIN helpdesk_tickets t ON t.id = m.ticket_id
         ${v}
        ORDER BY m.service_date DESC, m.id DESC
        LIMIT ${x} OFFSET ${y}`,g),B=await (0,i.P)(`SELECT COUNT(*) AS total
         FROM asset_maintenance m
         JOIN assets a       ON a.id = m.asset_id
         LEFT JOIN vendors v ON v.id = m.vendor_id
         ${v}`,g);return b.status(200).json({success:!0,data:A,page:w,per_page:x,total:Number(B[0]?.total||0),...u?{}:{summary:await z()}})}catch(a){return console.error("Asset maintenance error:",a),b.status(500).json({success:!1,error:a instanceof Error?a.message:"Failed to load service records"})}}var s=c(58112),t=c(18766);let u=(0,h.M)(d,"default"),v=(0,h.M)(d,"config"),w=new g.PagesAPIRouteModule({definition:{kind:f.A.PAGES_API,page:"/api/admin/operations/assets/maintenance",pathname:"/api/admin/operations/assets/maintenance",bundlePath:"",filename:""},userland:d,distDir:".next",relativeProjectDir:""});async function x(a,b,c){let d=await w.prepare(a,b,{srcPage:"/api/admin/operations/assets/maintenance"});if(!d){b.statusCode=400,b.end("Bad Request"),null==c.waitUntil||c.waitUntil.call(c,Promise.resolve());return}let{query:f,params:g,prerenderManifest:h,routerServerContext:i}=d;try{let c=a.method||"GET",d=(0,s.getTracer)(),e=d.getActiveScopeSpan(),j=w.instrumentationOnRequestError.bind(w),k=async e=>w.render(a,b,{query:{...f,...g},params:g,allowedRevalidateHeaderKeys:[],multiZoneDraftMode:!1,trustHostHeader:!1,previewProps:h.preview,propagateError:!1,dev:w.isDev,page:"/api/admin/operations/assets/maintenance",internalRevalidate:null==i?void 0:i.revalidate,onError:(...b)=>j(a,...b)}).finally(()=>{if(!e)return;e.setAttributes({"http.status_code":b.statusCode,"next.rsc":!1});let f=d.getRootSpanAttributes();if(!f)return;if(f.get("next.span_type")!==t.BaseServerSpan.handleRequest)return void console.warn(`Unexpected root span type '${f.get("next.span_type")}'. Please report this Next.js issue https://github.com/vercel/next.js`);let g=f.get("next.route");if(g){let a=`${c} ${g}`;e.setAttributes({"next.route":g,"http.route":g,"next.span_name":a}),e.updateName(a)}else e.updateName(`${c} ${a.url}`)});e?await k(e):await d.withPropagatedContext(a.headers,()=>d.trace(t.BaseServerSpan.handleRequest,{spanName:`${c} ${a.url}`,kind:s.SpanKind.SERVER,attributes:{"http.method":c,"http.target":a.url}},k))}catch(a){if(w.isDev)throw a;(0,e.sendError)(b,500,"Internal Server Error")}finally{null==c.waitUntil||c.waitUntil.call(c,Promise.resolve())}}},63415:(a,b,c)=>{c.d(b,{$3:()=>g,PS:()=>h,T1:()=>e,iT:()=>f});var d=c(88251);function e(a){let b=a.headers["x-forwarded-for"];return"string"==typeof b&&b?b.split(",")[0].trim():Array.isArray(b)&&b.length?b[0].split(",")[0].trim():a.socket?.remoteAddress||"unknown"}async function f(a){let b=function(a){let b=a.query.hash;if("string"==typeof b&&b)return b;let c=a.headers.authorization;if(c&&c.startsWith("Bearer ")){let a=c.slice(7).trim();if(a)return a}return null}(a);if(!b)return null;let c=await (0,d.P)("SELECT username, expires_at FROM admin_sessions WHERE hash = ? LIMIT 1",[b]);if(!c||0===c.length||new Date(c[0].expires_at)<=new Date)return null;let f=c[0].username,g=await (0,d.P)("SELECT id, user_type, status FROM admins WHERE username = ? LIMIT 1",[f]);if(!g||0===g.length||"active"!==g[0].status)return null;let h=g[0].id,i=await (0,d.P)(`SELECT DISTINCT p.module, p.action, r.name AS role_name
       FROM admin_roles ar
       INNER JOIN roles r            ON r.id = ar.role_id
       INNER JOIN role_permissions rp ON rp.role_id = ar.role_id
       INNER JOIN permissions p       ON p.id = rp.permission_id
      WHERE ar.admin_id = ?`,[h]),j=Array.from(new Set(i.map(a=>`${a.module}_${a.action}`))),k=Array.from(new Set(i.map(a=>a.role_name)));return{adminId:h,username:f,userType:g[0].user_type,roleNames:k,permissions:j,isSuperAdmin:k.some(a=>"super admin"===a.trim().toLowerCase()),ip:e(a)}}function g(a,b,c){return!!a&&(!!a.isSuperAdmin||a.permissions.includes(`${b}_${c}`))}async function h(a,b,c,d){let e=await f(a);return e?g(e,c,d)?e:(b.status(403).json({success:!1,error:`You do not have permission for this: ${c}_${d}`}),null):(b.status(401).json({success:!1,error:"Your session is invalid or has expired. Please sign in again."}),null)}},75600:a=>{a.exports=require("next/dist/compiled/next-server/pages-api.runtime.prod.js")},93139:(a,b,c)=>{c.d(b,{s:()=>d});function d(a,b){return`(${a}.next_due IS NOT NULL
           AND NOT EXISTS (SELECT 1 FROM asset_maintenance ${b}
                            WHERE ${b}.asset_id = ${a}.asset_id
                              AND ${b}.kind = ${a}.kind
                              AND (${b}.service_date > ${a}.service_date
                                   OR (${b}.service_date = ${a}.service_date
                                       AND ${b}.id > ${a}.id))))`}},96543:(a,b,c)=>{function d(a){if(null==a||""===a)return null;let b=Number(String(a).replace(/,/g,"").trim());return Number.isFinite(b)?b:null}function e(a){if(null==a||""===a)return null;let b=String(a).trim().slice(0,10);return/^\d{4}-\d{2}-\d{2}$/.test(b)?b:null}function f(a,b){if(null==a)return null;let c=String(a).trim();return""===c?null:c.slice(0,b)}function g(a){if(null==a||""===a)return null;let b=Number(a);return Number.isInteger(b)&&b>0?b:null}function h(a,b,c){let d=String(a??"").trim().toLowerCase();return b.includes(d)?d:c}function i(a){let b=a.replace(/\\/g,"\\\\").replace(/%/g,"\\%").replace(/_/g,"\\_");return`%${b}%`}c.d(b,{AR:()=>i,Bq:()=>t,Mw:()=>l,N6:()=>o,O1:()=>s,Ov:()=>z,TG:()=>d,Z$:()=>r,_$:()=>e,aI:()=>y,af:()=>u,cM:()=>w,fk:()=>g,gx:()=>f,i9:()=>n,iv:()=>x,jI:()=>v,jT:()=>p,ni:()=>j,qB:()=>q,yH:()=>k,yL:()=>h,zN:()=>m});let j=["draft","in_progress","submitted","evaluation","awarded","unsuccessful","closed"],k=["government","private"],l=["open","selective","quotation","direct"],m=["technical","financial","both"],n=["pending","in_progress","completed"],o=["active","completed"],p=["unsuccessful","cancelled","expired"],q=["active","inactive","blacklisted"],r=["company","marketplace"],s=["registration_no","category","cidb_grade","bumiputera","rating"],t=["prospect","active","inactive"],u=["government","education","healthcare","private","local_government","other"],v=["new","contacted","qualified","proposal","negotiation","won","lost"],w=["referral","cold_call","website","event","tender","other"],x=["draft","sent","accepted","rejected","expired"];function y(a){if(!a)return"open";let b=new Date(a);if(Number.isNaN(b.getTime()))return"open";let c=new Date;c.setHours(0,0,0,0),b.setHours(0,0,0,0);let d=Math.round((b.getTime()-c.getTime())/864e5);return d<0?"closed":d<=7?"closing":"open"}function z(a){return!a||a<=0?"":a<1024?`${a} B`:a<1048576?`${Math.round(a/1024)} KB`:`${(a/1048576).toFixed(1)} MB`}}};var b=require("../../../../../webpack-api-runtime.js");b.C(a);var c=b.X(0,[57169,95514,92102],()=>b(b.s=57381));module.exports=c})();