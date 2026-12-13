/* Shared login + cloud storage (Supabase). Rides, routes and settings live in the database. */
const Cloud=(()=>{
  const bad=/YOUR_/.test(CONFIG.SUPABASE_URL);
  const sb=bad?null:supabase.createClient(CONFIG.SUPABASE_URL,CONFIG.SUPABASE_ANON_KEY);
  let user=null,ready=null;
  const el=(h)=>{const d=document.createElement("div");d.innerHTML=h;return d.firstElementChild};
  const ck=r=>{if(r.error)throw r.error;return r.data};
  function bar(){
    const p=location.pathname,cur=k=>p.includes(k)?"font-weight:700;color:#fc4c02;":"";
    const b=el(`<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;font:15px system-ui;color:#888;padding:4px 0 14px">
      <a href="index.html" style="color:inherit">Menu</a>
      <a href="ride.html" style="color:inherit;${cur("ride")}">Live ride</a>
      <a href="analyzer.html" style="color:inherit;${cur("analyzer")}">Analyzer</a>
      <span style="flex:1"></span>
      <span style="font-size:12px">${user.email}</span>
      <a href="#" id="so" style="color:inherit">Sign out</a></div>`);
    b.querySelector("#so").onclick=async e=>{e.preventDefault();await sb.auth.signOut();location.href="index.html"};
    document.body.prepend(b);
  }
  function form(){
    const o=el(`<div style="position:fixed;inset:0;background:#121214;color:#f0f0f3;display:flex;align-items:center;justify-content:center;z-index:10;font:16px system-ui;padding:16px">
      <div style="width:100%;max-width:340px"><h2 style="margin:0 0 4px;color:#fc4c02">Spinr</h2>
      <p style="color:#9a9aa5;margin:0 0 12px;font-size:14px">Your rides are saved to your account, so they sync across all your devices.</p>
      <input id="cE" type="email" placeholder="Email" style="width:100%;padding:12px;margin-bottom:8px;border-radius:10px;border:1px solid #33333a;background:#1d1d21;color:inherit;font-size:16px">
      <input id="cP" type="password" placeholder="Password (6+ characters)" style="width:100%;padding:12px;margin-bottom:10px;border-radius:10px;border:1px solid #33333a;background:#1d1d21;color:inherit;font-size:16px">
      <button id="cI" style="padding:12px 16px;border-radius:10px;border:0;background:#fc4c02;color:#fff;font-weight:600;font-size:16px">Sign in</button>
      <button id="cU" style="padding:12px 16px;border-radius:10px;border:1px solid #33333a;background:none;color:inherit;margin-left:6px;font-size:16px">Create account</button>
      <p id="cM" style="color:#e5484d;font-size:14px"></p></div></div>`);
    document.body.appendChild(o);
    const M=t=>o.querySelector("#cM").textContent=t,E=()=>o.querySelector("#cE").value.trim(),P=()=>o.querySelector("#cP").value;
    o.querySelector("#cI").onclick=async()=>{
      const r=await sb.auth.signInWithPassword({email:E(),password:P()});
      if(r.error)return M(r.error.message);
      user=r.data.user;o.remove();bar();ready();
    };
    o.querySelector("#cU").onclick=async()=>{
      const r=await sb.auth.signUp({email:E(),password:P()});
      if(r.error)return M(r.error.message);
      if(r.data.session){user=r.data.user;o.remove();bar();ready()}else M("Check your email to confirm your account, then sign in.");
    };
  }
  async function init(cb){
    if(bad){document.body.insertAdjacentHTML("afterbegin",'<p style="color:#e5484d;padding:16px">Add your Supabase URL and anon key to config.js (see README).</p>');return}
    ready=cb;const s=(await sb.auth.getSession()).data.session;
    if(s){user=s.user;bar();cb()}else form();
  }
  return{
    init,
    rides:async()=>ck(await sb.from("rides").select("name,t0,p,hr,cad,km").order("t0")),
    saveRide:async r=>ck(await sb.from("rides").upsert({name:r.name,t0:r.t0,p:r.p,hr:r.hr||0,cad:r.cad||0,km:r.km||0,user_id:user.id},{onConflict:"user_id,t0"})),
    delRide:async t0=>ck(await sb.from("rides").delete().eq("t0",t0)),
    routes:async()=>ck(await sb.from("routes").select("name,segs")),
    saveRoute:async(name,segs)=>ck(await sb.from("routes").upsert({name,segs,user_id:user.id},{onConflict:"user_id,name"})),
    getSettings:async()=>(ck(await sb.from("settings").select("ftp,weight").maybeSingle())||{}),
    setSettings:async s=>ck(await sb.from("settings").upsert({user_id:user.id,...s}))
  };
})();
