import { useState, useMemo } from "react";

// ═══════════════════════════════════════════════
//  CONSTANTS
// ═══════════════════════════════════════════════
const MAX_CPM = 6;
const C = {
  pink:"#C2185B", pinkL:"#FCE4EC", pinkM:"#E91E63",
  purp:"#6A1B9A", purpL:"#F3E5F5",
  green:"#2E7D32", greenL:"#E8F5E9",
  gold:"#E65100", goldL:"#FFF3E0",
  blue:"#1565C0", blueL:"#E3F2FD",
  dark:"#1A1A2E", gray:"#F5F5F5", white:"#FFFFFF",
};

// ═══════════════════════════════════════════════
//  DEFAULT DATA
// ═══════════════════════════════════════════════
const DEF_ZONES = [
  {id:1,name:"Маникюр",emoji:"💅",spots:6,price:230,cpm:6,sal:40,on:true},
  {id:2,name:"Педикюр",emoji:"🦶",spots:2,price:260,cpm:5,sal:40,on:true},
  {id:3,name:"Волосы",emoji:"✂️",spots:2,price:300,cpm:4,sal:35,on:true},
  {id:4,name:"ВИП кабинеты",emoji:"👑",spots:2,price:320,cpm:4,sal:40,on:true},
  {id:5,name:"Ресницы",emoji:"👁️",spots:3,price:250,cpm:4,sal:40,on:true},
  {id:6,name:"Маник+педик 4 руки",emoji:"⚡",spots:0,price:420,cpm:5,sal:40,on:false},
  {id:7,name:"Макияж",emoji:"💄",spots:0,price:280,cpm:5,sal:40,on:false},
];
const DEF_EXP = [
  {id:1,name:"Аренда",amt:20000},{id:2,name:"Администратор",amt:12000},
  {id:3,name:"Онлайн-менеджер",amt:2000},{id:4,name:"Электричество",amt:2500},
  {id:5,name:"Интернет",amt:399},{id:6,name:"Расходники",amt:7000},
  {id:7,name:"Уборка",amt:3000},{id:8,name:"Бухгалтер",amt:500},
  {id:9,name:"Таргет",amt:6000},{id:10,name:"Таргетолог",amt:2000},
];
const DEF_SERVICES = [
  {id:1,zid:1,name:"Маникюр без покрытия",price:120},
  {id:2,zid:1,name:"Маникюр + гель-лак",price:230},
  {id:3,zid:1,name:"Наращивание ногтей",price:320},
  {id:4,zid:2,name:"Педикюр без покрытия",price:150},
  {id:5,zid:2,name:"Педикюр + гель-лак",price:260},
  {id:6,zid:3,name:"Стрижка + укладка",price:220},
  {id:7,zid:3,name:"Окрашивание",price:350},
  {id:8,zid:4,name:"Ламинирование ресниц",price:200},
  {id:9,zid:4,name:"Наращивание ресниц",price:320},
  {id:10,zid:4,name:"Оформление бровей",price:100},
];
const DEF_MASTERS = [
  {id:1,name:"Мастер 1",zone:"Маникюр",emoji:"💅",sal:40},
  {id:2,name:"Мастер 2",zone:"Маникюр",emoji:"💅",sal:40},
  {id:3,name:"Мастер 3",zone:"Педикюр",emoji:"🦶",sal:40},
  {id:4,name:"Мастер 4",zone:"Волосы",emoji:"✂️",sal:35},
];
const DEF_SCRIPTS = [
  {id:1,cat:"Запись",title:"Входящий запрос",text:'Привет! Рада видеть тебя 😊 Записываем! Уточни пожалуйста:\n— Какая услуга интересует?\n— Удобное время — будни или выходные?\nПодберём идеальное окошко!'},
  {id:2,cat:"Запись",title:"Вопрос о цене",text:'Маникюр с покрытием гель-лак — от 230 AED. Стоимость зависит от дизайна 😊\nПоказать примеры работ? Или сразу подобрать время?'},
  {id:3,cat:"Возврат",title:"Клиент давно не был",text:'Привет, [Имя]! Прошло уже 4 недели 😊 Самое время обновиться — записать тебя? Вот ссылка на онлайн-запись: [ссылка]'},
  {id:4,cat:"Отзывы",title:"Просьба об отзыве",text:'Привет, [Имя]! Как ноготки? 😊 Будем очень рады, если оставишь отзыв — для нас это важно!\n[ссылка на Google]\nЗаодно — записать тебя на следующий раз?'},
  {id:5,cat:"Конфликт",title:"Работа с жалобой",text:'Понимаю вас, это неприятно. Мы обязательно разберёмся в ситуации.\nМогу предложить [скидку / повторную процедуру / приоритетную запись].\nКак вам будет удобнее?'},
  {id:6,cat:"Реферал",title:"Реферальная программа",text:'Кстати, у нас есть классная штука 😊 Если приведёшь подругу — вы обе получаете по 50 AED на следующий визит. Просто скажи ей написать нам и упомянуть тебя!'},
];
const DEF_REGS = [
  {id:1,role:"Мастер маникюра",title:"Регламент мастера маникюра",text:"1. Приход за 15 минут до первого клиента\n2. Рабочее место подготовлено до прихода клиента\n3. Стерилизация инструментов после каждого клиента\n4. Предлагать запись на следующий визит\n5. Телефон убран при клиенте\n6. Форма/внешний вид — аккуратный\n7. Не обсуждать других клиентов и коллег"},
  {id:2,role:"Администратор",title:"Регламент администратора",text:"1. Открытие за 30 минут до начала работы\n2. Все записи только через Altegio\n3. Ответ на входящие в течение 15 минут\n4. Ежедневный отчёт собственнику в конце смены\n5. Скидки только с согласования\n6. Работа с жалобами — выслушать, предложить решение\n7. Проверять спящих клиентов (30+ дней)"},
  {id:3,role:"Онлайн-менеджер",title:"Регламент онлайн-менеджера",text:"1. Ответ в WhatsApp — до 15 минут\n2. Ответ в Instagram — до 20 минут\n3. Каждый диалог заканчивать предложением записаться\n4. Не использовать: 'не знаю', 'невозможно', 'проблема'\n5. Ежедневный отчёт: входящие / записи / жалобы\n6. Реагировать на все комментарии в Instagram\n7. Вести таблицу активных лидов"},
];
const DEF_SUPPLIERS = [
  {id:1,name:"NailPro Dubai",cat:"Расходники",contact:"+971 50 111 2222",items:"Гель-лаки, базы, топы",terms:"Доставка 2 дня, от 500 AED",rating:5,notes:"Надёжный, всегда в наличии"},
  {id:2,name:"BeautySupply AE",cat:"Оборудование",contact:"+971 55 333 4444",items:"Лампы, фрезеры, пилки",terms:"Доставка 3-5 дней",rating:4,notes:"Хорошие цены на оптом"},
];
const DEF_STOCK = [
  {id:1,name:"Гель-лак (упаковок)",qty:24,min:10,unit:"шт"},
  {id:2,name:"База",qty:8,min:5,unit:"шт"},
  {id:3,name:"Топ",qty:6,min:5,unit:"шт"},
  {id:4,name:"Пилки (уп.)",qty:3,min:5,unit:"уп"},
  {id:5,name:"Дез. средство (л)",qty:2,min:1,unit:"л"},
  {id:6,name:"Перчатки (уп.)",qty:5,min:3,unit:"уп"},
];
const DEF_TASKS = [
  {id:1,text:"Проверить запасы расходников",done:false,priority:"high",date:"2025-06-12"},
  {id:2,text:"Напомнить спящим клиентам о записи",done:false,priority:"med",date:"2025-06-12"},
];

// ═══════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════
const fA = n => Math.round(n||0).toLocaleString("ru-RU")+" AED";
const fD = s => s ? new Date(s+"T12:00:00").toLocaleDateString("ru-RU",{day:"2-digit",month:"short"}) : "";
const tod = () => new Date().toISOString().slice(0,10);
let UID=500; const uid=()=>++UID;

// ═══════════════════════════════════════════════
//  UI PRIMITIVES
// ═══════════════════════════════════════════════
function NI({value,onChange,min=0,max=99999}){
  const [t,sT]=useState(String(value));
  return <input type="text" inputMode="numeric" value={t}
    onChange={e=>{const r=e.target.value.replace(/\D/g,"");sT(r);if(r){const n=Math.min(max,Math.max(min,+r));onChange(n);}}}
    onBlur={e=>{const n=parseInt(e.target.value)||0;const c=Math.min(max,Math.max(min,n));onChange(c);sT(String(c));}}
    onFocus={e=>e.target.select()}
    style={{width:"100%",padding:"8px 10px",border:"1.5px solid #E0C8D0",borderRadius:9,fontSize:15,fontWeight:700,textAlign:"right",color:C.dark,background:"#FFFBFC",outline:"none",boxSizing:"border-box"}}/>;
}
const Lbl=({c})=><div style={{fontSize:10,fontWeight:700,color:"#999",textTransform:"uppercase",letterSpacing:.7,marginBottom:5}}>{c}</div>;
function Tog({on,fn}){return <div onClick={fn} style={{cursor:"pointer",width:42,height:24,borderRadius:12,background:on?C.pink:"#ccc",display:"flex",alignItems:"center",padding:"0 3px",justifyContent:on?"flex-end":"flex-start",transition:"background .2s",flexShrink:0}}><div style={{width:18,height:18,borderRadius:9,background:C.white,boxShadow:"0 1px 3px rgba(0,0,0,.2)"}}/></div>;}
function Card({children,bdr,style={}}){return <div style={{background:C.white,borderRadius:18,marginBottom:12,overflow:"hidden",boxShadow:"0 2px 14px rgba(0,0,0,0.07)",border:bdr||"none",...style}}>{children}</div>;}
function SH({children,bg=C.purp}){return <div style={{background:bg,padding:"11px 18px",color:C.white,fontWeight:700,fontSize:11,letterSpacing:1.2,textTransform:"uppercase"}}>{children}</div>;}
function Pill({c,bg=C.pinkL,col=C.pink}){return <span style={{background:bg,color:col,fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:20,whiteSpace:"nowrap"}}>{c}</span>;}
function Btn({c,fn,bg=C.pink,col=C.white,style={}}){return <button onClick={fn} style={{background:bg,color:col,border:"none",borderRadius:10,padding:"11px 16px",fontWeight:700,fontSize:13,cursor:"pointer",...style}}>{c}</button>;}
function StatBox({icon,label,value,col=C.pink,bg=C.pinkL}){return <div style={{background:bg,borderRadius:14,padding:"14px 10px",textAlign:"center"}}><div style={{fontSize:22,marginBottom:4}}>{icon}</div><div style={{fontSize:10,color:"#888",textTransform:"uppercase",letterSpacing:.5,marginBottom:4}}>{label}</div><div style={{fontSize:15,fontWeight:900,color:col}}>{value}</div></div>;}
function LoadBar({pct}){const col=pct>=80?C.green:pct>=50?C.gold:C.pink;return <div style={{marginTop:6}}><div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#888",marginBottom:3}}><span>Загрузка</span><b style={{color:col}}>{pct}%</b></div><div style={{background:"#f0f0f0",borderRadius:6,height:7}}><div style={{width:`${pct}%`,height:"100%",background:col,borderRadius:6,transition:"width .3s"}}/></div></div>;}
const inpStyle={width:"100%",padding:"9px 10px",border:"1.5px solid #E0C8D0",borderRadius:9,fontSize:14,outline:"none",boxSizing:"border-box"};

// ═══════════════════════════════════════════════
//  LOGIN
// ═══════════════════════════════════════════════
const USERS={owner:{name:"Владелец",role:"owner",pin:"1234",emoji:"👑"},admin:{name:"Администратор",role:"admin",pin:"0000",emoji:"🖥️"}};
function Login({onLogin}){
  const [pin,sPin]=useState("");
  const [role,sRole]=useState("owner");
  const [err,sErr]=useState(false);
  const attempt=()=>{if(pin===USERS[role].pin){onLogin(USERS[role]);sErr(false);}else{sErr(true);sPin("");}};
  const add=d=>sPin(p=>p.length<4?p+d:p);
  return <div style={{minHeight:"100vh",background:`linear-gradient(135deg,${C.pink} 0%,${C.purp} 100%)`,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
    <div style={{background:C.white,borderRadius:24,padding:32,width:"100%",maxWidth:340,textAlign:"center",boxShadow:"0 20px 60px rgba(0,0,0,.2)"}}>
      <div style={{fontSize:48,marginBottom:8}}>💅</div>
      <div style={{fontWeight:900,fontSize:22,color:C.dark,marginBottom:4}}>Мой Салон</div>
      <div style={{fontSize:13,color:"#888",marginBottom:24}}>Дубай · Управление</div>
      <div style={{display:"flex",gap:8,marginBottom:24}}>
        {Object.entries(USERS).map(([k,u])=><button key={k} onClick={()=>{sRole(k);sPin("");sErr(false);}} style={{flex:1,padding:"10px 8px",borderRadius:12,border:`2px solid ${role===k?C.pink:"#eee"}`,background:role===k?C.pinkL:C.white,color:role===k?C.pink:"#888",fontWeight:700,fontSize:13,cursor:"pointer"}}>{u.emoji} {u.name}</button>)}
      </div>
      <div style={{display:"flex",justifyContent:"center",gap:12,marginBottom:20}}>
        {[0,1,2,3].map(i=><div key={i} style={{width:16,height:16,borderRadius:8,background:pin.length>i?C.pink:"#eee",transition:"background .15s"}}/>)}
      </div>
      {err&&<div style={{color:C.pink,fontSize:12,marginBottom:12}}>Неверный PIN. Попробуй ещё раз.</div>}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:12}}>
        {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((d,i)=><button key={i} onClick={()=>d==="⌫"?sPin(p=>p.slice(0,-1)):d!==""?add(String(d)):null} style={{padding:"16px 0",borderRadius:12,border:"none",background:d===""?"transparent":"#f5f5f5",fontSize:20,fontWeight:700,cursor:d===""?"default":"pointer",color:C.dark}}>{d}</button>)}
      </div>
      <Btn c="Войти" fn={attempt} style={{width:"100%",padding:14,fontSize:15}}/>
      <div style={{marginTop:16,fontSize:11,color:"#bbb"}}>Владелец: 1234 · Администратор: 0000</div>
    </div>
  </div>;
}

// ═══════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════
function Dashboard({S,user}){
  const calc=useMemo(()=>S.zones.map(z=>{
    if(!z.on||!z.spots)return{...z,clients:0,rev:0,fot:0};
    const clients=z.spots*z.cpm,rev=clients*z.price*S.days,fot=rev*z.sal/100;
    return{...z,clients,rev,fot};
  }),[S.zones,S.days]);
  const planRev=calc.reduce((s,c)=>s+c.rev,0);
  const planFot=calc.reduce((s,c)=>s+c.fot,0);
  const planFixed=S.exp.reduce((s,e)=>s+(+e.amt||0),0);
  const planProfit=planRev-planFot-planFixed;
  const factInc=S.daily.reduce((s,d)=>s+d.entries.filter(e=>e.type==="income").reduce((a,e)=>a+(+e.amt||0),0),0);
  const factExp=S.daily.reduce((s,d)=>s+d.entries.filter(e=>e.type==="expense").reduce((a,e)=>a+(+e.amt||0),0),0);
  const factProfit=factInc-factExp;
  const lowStock=S.stock.filter(s=>s.qty<=s.min);
  const pendingTasks=S.tasks.filter(t=>!t.done).length;
  return <div>
    <div style={{background:`linear-gradient(135deg,${C.pink} 0%,${C.purp} 100%)`,borderRadius:20,padding:"22px 20px 20px",marginBottom:14,color:C.white}}>
      <div style={{fontSize:11,opacity:.7,letterSpacing:2,textTransform:"uppercase",marginBottom:2}}>Добро пожаловать</div>
      <div style={{fontSize:22,fontWeight:900,marginBottom:16}}>Мой Салон · Дубай 💅</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
        {[{l:"Выручка/мес (план)",v:fA(planRev)},{l:"Прибыль/мес (план)",v:fA(planProfit)},{l:"Факт доход",v:fA(factInc)},{l:"Факт прибыль",v:fA(factProfit)}].map(({l,v})=><div key={l} style={{background:"rgba(255,255,255,.13)",borderRadius:12,padding:"10px 12px"}}><div style={{fontSize:9,opacity:.7,marginBottom:2}}>{l}</div><div style={{fontSize:15,fontWeight:800}}>{v}</div></div>)}
      </div>
    </div>
    {/* Alerts */}
    {(lowStock.length>0||pendingTasks>0)&&<Card><div style={{padding:"12px 16px"}}>
      {lowStock.length>0&&<div style={{background:C.goldL,borderRadius:10,padding:"10px 14px",marginBottom:8,fontSize:13,color:C.gold,fontWeight:600}}>⚠️ Заканчивается на складе: {lowStock.map(s=>s.name).join(", ")}</div>}
      {pendingTasks>0&&<div style={{background:C.blueL,borderRadius:10,padding:"10px 14px",fontSize:13,color:C.blue,fontWeight:600}}>📋 Открытых задач: {pendingTasks}</div>}
    </div></Card>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:14}}>
      <StatBox icon="👥" label="Клиентов/день" value={calc.reduce((s,c)=>s+c.clients,0)+" чел"} col={C.purp} bg={C.purpL}/>
      <StatBox icon="📦" label="Склад ⚠️" value={lowStock.length+" поз."} col={C.gold} bg={C.goldL}/>
      <StatBox icon="✅" label="Задач" value={pendingTasks+" шт"} col={C.blue} bg={C.blueL}/>
    </div>
    <Card><SH bg={C.pink}>🏆 Топ направлений</SH>
      <div style={{padding:"12px 16px"}}>
        {[...calc].filter(c=>c.on&&c.rev>0).sort((a,b)=>b.rev-a.rev).slice(0,4).map((c,i)=><div key={c.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:"1px solid #f5f5f5"}}>
          <span style={{fontWeight:700,fontSize:13}}>{["🥇","🥈","🥉"][i]||"·"} {c.emoji} {c.name}</span>
          <span style={{fontWeight:800,color:C.pink,fontSize:13}}>{fA(c.rev)}</span>
        </div>)}
      </div>
    </Card>
    {S.daily.length>0&&<Card><SH bg={C.purp}>📅 Последние записи</SH>
      <div style={{padding:"12px 16px"}}>
        {[...S.daily].slice(-3).reverse().map(d=>{
          const inc=d.entries.filter(e=>e.type==="income").reduce((s,e)=>s+(+e.amt||0),0);
          const exp=d.entries.filter(e=>e.type==="expense").reduce((s,e)=>s+(+e.amt||0),0);
          return <div key={d.id} style={{display:"flex",justifyContent:"space-between",padding:"9px 0",borderBottom:"1px solid #f5f5f5"}}>
            <span style={{fontSize:13,color:"#555"}}>{fD(d.date)}</span>
            <div style={{display:"flex",gap:12}}><span style={{fontSize:13,fontWeight:700,color:C.green}}>+{fA(inc)}</span><span style={{fontSize:13,fontWeight:700,color:C.pink}}>-{fA(exp)}</span></div>
          </div>;
        })}
      </div>
    </Card>}
  </div>;
}

// ═══════════════════════════════════════════════
//  MASTER REPORT (выручка по мастерам)
// ═══════════════════════════════════════════════
function MasterReport({S}){
  const [date,sDate]=useState(tod());
  const [vals,sVals]=useState(()=>Object.fromEntries(S.masters.map(m=>[m.id,{clients:"",revenue:""}])));
  const [saved,sSaved]=useState([]);
  const updVal=(mid,f,v)=>sVals(x=>({...x,[mid]:{...x[mid],[f]:v}}));
  const totalRev=Object.values(vals).reduce((s,v)=>s+(+v.revenue||0),0);
  const totalFot=S.masters.reduce((s,m)=>s+(+vals[m.id]?.revenue||0)*m.sal/100,0);
  const save=()=>{
    const rows=S.masters.map(m=>({mid:m.id,name:m.name,emoji:m.emoji,sal:m.sal,clients:+vals[m.id]?.clients||0,revenue:+vals[m.id]?.revenue||0,fot:(+vals[m.id]?.revenue||0)*m.sal/100}));
    sSaved(sv=>[...sv.filter(s=>s.date!==date),{date,rows,totalRev,totalFot}].sort((a,b)=>a.date.localeCompare(b.date)));
    alert("Сохранено!");
  };
  return <div>
    <Card><SH bg={C.pink}>\ud83d\udc85 \u0412\u044b\u0440\u0443\u0447\u043a\u0430 \u043f\u043e \u043c\u0430\u0441\u0442\u0435\u0440\u0430\u043c</SH>
      <div style={{padding:"14px 16px"}}>
        <div style={{marginBottom:16}}><Lbl c="\u0414\u0430\u0442\u0430"/><input type="date" value={date} onChange={e=>sDate(e.target.value)} style={{...inpStyle}}/></div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 90px 110px 90px",gap:8,marginBottom:8,padding:"0 4px"}}>
          {["\u041c\u0430\u0441\u0442\u0435\u0440","\u041a\u043b\u0438\u0435\u043d\u0442\u043e\u0432","\u0412\u044b\u0440\u0443\u0447\u043a\u0430 AED","\u0424\u041e\u0422"].map(h=><div key={h} style={{fontSize:10,fontWeight:700,color:"#999",textTransform:"uppercase",letterSpacing:.5}}>{h}</div>)}
        </div>
        {S.masters.map(m=>{
          const rev=+vals[m.id]?.revenue||0;const fot=rev*m.sal/100;
          return <div key={m.id} style={{display:"grid",gridTemplateColumns:"1fr 90px 110px 90px",gap:8,alignItems:"center",marginBottom:10,padding:"10px 12px",background:C.pinkL,borderRadius:12}}>
            <div style={{fontWeight:700,fontSize:14}}>{m.emoji} {m.name}<div style={{fontSize:10,color:"#888",fontWeight:400}}>{m.zone} \u00b7 {m.sal}%</div></div>
            <input type="number" value={vals[m.id]?.clients||""} onChange={e=>updVal(m.id,"clients",e.target.value)} onFocus={e=>e.target.select()} placeholder="0" style={{...inpStyle,fontSize:15,padding:"8px 8px"}}/>
            <input type="number" value={vals[m.id]?.revenue||""} onChange={e=>updVal(m.id,"revenue",e.target.value)} onFocus={e=>e.target.select()} placeholder="0" style={{...inpStyle,fontSize:15,padding:"8px 8px",color:C.green,fontWeight:800}}/>
            <div style={{fontWeight:700,fontSize:13,color:C.pink,textAlign:"right"}}>{fot>0?fA(fot):"\u2014"}</div>
          </div>;
        })}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:6,marginBottom:16}}>
          <div style={{background:C.greenL,borderRadius:12,padding:"12px",textAlign:"center"}}><div style={{fontSize:10,color:C.green,fontWeight:700,marginBottom:4}}>\u0418\u0422\u041e\u0413\u041e \u0412\u042b\u0420\u0423\u0427\u041a\u0410</div><div style={{fontSize:18,fontWeight:900,color:C.green}}>{fA(totalRev)}</div></div>
          <div style={{background:C.pinkL,borderRadius:12,padding:"12px",textAlign:"center"}}><div style={{fontSize:10,color:C.pink,fontWeight:700,marginBottom:4}}>\u0418\u0422\u041e\u0413\u041e \u0424\u041e\u0422</div><div style={{fontSize:18,fontWeight:900,color:C.pink}}>{fA(totalFot)}</div></div>
          <div style={{background:C.purpL,borderRadius:12,padding:"12px",textAlign:"center"}}><div style={{fontSize:10,color:C.purp,fontWeight:700,marginBottom:4}}>\u0414\u041e\u0425\u041e\u0414 \u0421\u0410\u041b\u041e\u041d\u0410</div><div style={{fontSize:18,fontWeight:900,color:C.purp}}>{fA(totalRev-totalFot)}</div></div>
        </div>
        <Btn c="\ud83d\udcbe \u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043e\u0442\u0447\u0451\u0442" fn={save} style={{width:"100%",padding:14}}/>
      </div>
    </Card>
    {saved.length>0&&<Card><SH bg={C.purp}>\ud83d\udccb \u0418\u0441\u0442\u043e\u0440\u0438\u044f</SH>
      <div style={{padding:"12px 16px"}}>
        {[...saved].reverse().map(s=><div key={s.date} style={{padding:"10px 0",borderBottom:"1px solid #f5f5f5"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}><span style={{fontWeight:800,fontSize:14}}>{fD(s.date)}</span><span style={{fontWeight:900,color:C.green,fontSize:14}}>{fA(s.totalRev)}</span></div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 50px 90px 80px",gap:4,marginBottom:4}}>{["\u041c\u0430\u0441\u0442\u0435\u0440","\u041a\u043b.","\u0412\u044b\u0440\u0443\u0447\u043a\u0430","\u0424\u041e\u0422"].map(h=><div key={h} style={{fontSize:9,color:"#bbb",fontWeight:700,textTransform:"uppercase"}}>{h}</div>)}</div>
          {s.rows.filter(r=>r.revenue>0).map(r=><div key={r.mid} style={{display:"grid",gridTemplateColumns:"1fr 50px 90px 80px",gap:4,padding:"5px 0",borderBottom:"1px solid #f9f9f9",alignItems:"center"}}>
            <span style={{fontSize:13,fontWeight:600}}>{r.emoji} {r.name}</span>
            <span style={{fontSize:12,color:"#888",textAlign:"right"}}>{r.clients}</span>
            <span style={{fontSize:13,fontWeight:700,color:C.green,textAlign:"right"}}>{fA(r.revenue)}</span>
            <span style={{fontSize:12,color:C.pink,textAlign:"right"}}>{fA(r.fot)}</span>
          </div>)}
        </div>)}
      </div>
    </Card>}
  </div>;
}

function DailyReport({S}){
  const [date,sDate]=useState(tod());
  const [entries,sEntries]=useState([{id:uid(),name:"",amt:"",type:"income"}]);
  const addE=()=>sEntries(e=>[...e,{id:uid(),name:"",amt:"",type:"income"}]);
  const updE=(id,f,v)=>sEntries(e=>e.map(x=>x.id===id?{...x,[f]:v}:x));
  const delE=id=>sEntries(e=>e.filter(x=>x.id!==id));
  const inc=entries.filter(e=>e.type==="income").reduce((s,e)=>s+(+e.amt||0),0);
  const exp=entries.filter(e=>e.type==="expense").reduce((s,e)=>s+(+e.amt||0),0);
  const save=()=>{
    const valid=entries.filter(e=>e.name&&e.amt);
    if(!valid.length)return;
    S.setDaily(d=>[...d.filter(x=>x.date!==date),{id:uid(),date,entries:valid.map(e=>({...e,amt:+e.amt}))}].sort((a,b)=>a.date.localeCompare(b.date)));
    alert("Сохранено!");
  };
  return <div>
    <Card><SH bg={C.pink}>📅 Ежедневный отчёт</SH>
      <div style={{padding:"14px 16px"}}>
        <div style={{marginBottom:14}}><Lbl c="Дата"/><input type="date" value={date} onChange={e=>sDate(e.target.value)} style={{...inpStyle}}/></div>
        {entries.map((e,i)=><div key={e.id} style={{display:"grid",gridTemplateColumns:"1fr 100px 90px 28px",gap:8,marginBottom:10,alignItems:"end"}}>
          <div>{i===0&&<Lbl c="Описание"/>}<input value={e.name} onChange={ev=>updE(e.id,"name",ev.target.value)} placeholder="Выручка маникюр..." style={{...inpStyle,fontSize:13}}/></div>
          <div>{i===0&&<Lbl c="Сумма"/>}<input type="number" value={e.amt} onChange={ev=>updE(e.id,"amt",ev.target.value)} onFocus={ev=>ev.target.select()} placeholder="0" style={{...inpStyle,fontSize:13,fontWeight:700,textAlign:"right"}}/></div>
          <div>{i===0&&<Lbl c="Тип"/>}<select value={e.type} onChange={ev=>updE(e.id,"type",ev.target.value)} style={{width:"100%",padding:"8px 6px",border:`1.5px solid ${e.type==="income"?"#A5D6A7":"#EF9A9A"}`,borderRadius:9,fontSize:12,fontWeight:700,color:e.type==="income"?C.green:C.pink,background:e.type==="income"?C.greenL:C.pinkL,outline:"none"}}><option value="income">Приход</option><option value="expense">Расход</option></select></div>
          <div style={{paddingTop:i===0?20:0}}><button onClick={()=>delE(e.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#ccc",fontSize:18,padding:0}}>✕</button></div>
        </div>)}
        <button onClick={addE} style={{width:"100%",padding:10,background:"transparent",border:"2px dashed #E0C8D0",borderRadius:10,color:C.pink,fontSize:13,fontWeight:700,cursor:"pointer",marginBottom:16}}>＋ Добавить строку</button>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:16}}>
          <div style={{background:C.greenL,borderRadius:12,padding:"12px",textAlign:"center"}}><div style={{fontSize:10,color:C.green,fontWeight:700,marginBottom:4}}>ПРИХОД</div><div style={{fontSize:16,fontWeight:900,color:C.green}}>{fA(inc)}</div></div>
          <div style={{background:C.pinkL,borderRadius:12,padding:"12px",textAlign:"center"}}><div style={{fontSize:10,color:C.pink,fontWeight:700,marginBottom:4}}>РАСХОД</div><div style={{fontSize:16,fontWeight:900,color:C.pink}}>{fA(exp)}</div></div>
          <div style={{background:inc-exp>=0?C.greenL:C.pinkL,borderRadius:12,padding:"12px",textAlign:"center"}}><div style={{fontSize:10,color:inc-exp>=0?C.green:C.pink,fontWeight:700,marginBottom:4}}>ИТОГО</div><div style={{fontSize:16,fontWeight:900,color:inc-exp>=0?C.green:C.pink}}>{fA(inc-exp)}</div></div>
        </div>
        <Btn c="💾 Сохранить" fn={save} style={{width:"100%",padding:14}}/>
      </div>
    </Card>
    {S.daily.length>0&&<Card><SH bg={C.purp}>📋 История</SH>
      <div style={{padding:"12px 16px"}}>
        {[...S.daily].reverse().map(d=>{
          const inc=d.entries.filter(e=>e.type==="income").reduce((s,e)=>s+(+e.amt||0),0);
          const exp=d.entries.filter(e=>e.type==="expense").reduce((s,e)=>s+(+e.amt||0),0);
          return <div key={d.id} style={{padding:"10px 0",borderBottom:"1px solid #f5f5f5"}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}><span style={{fontWeight:700}}>{fD(d.date)}</span><span style={{fontWeight:800,color:inc-exp>=0?C.green:C.pink}}>{fA(inc-exp)}</span></div>
            {d.entries.map(e=><div key={e.id} style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#888",paddingLeft:8}}><span>{e.name}</span><span style={{color:e.type==="income"?C.green:C.pink,fontWeight:600}}>{e.type==="income"?"+":" -"}{fA(+e.amt||0)}</span></div>)}
          </div>;
        })}
      </div>
    </Card>}
  </div>;
}

// ═══════════════════════════════════════════════
//  MONTHLY P&L
// ═══════════════════════════════════════════════
function MonthPL({S}){
  const calc=useMemo(()=>S.zones.map(z=>{if(!z.on||!z.spots)return{...z,clients:0,rev:0,fot:0};const clients=z.spots*z.cpm,rev=clients*z.price*S.days,fot=rev*z.sal/100;return{...z,clients,rev,fot};}),[S.zones,S.days]);
  const pRev=calc.reduce((s,c)=>s+c.rev,0),pFot=calc.reduce((s,c)=>s+c.fot,0),pFixed=S.exp.reduce((s,e)=>s+(+e.amt||0),0),pProfit=pRev-pFot-pFixed;
  const fInc=S.daily.reduce((s,d)=>s+d.entries.filter(e=>e.type==="income").reduce((a,e)=>a+(+e.amt||0),0),0);
  const fExp=S.daily.reduce((s,d)=>s+d.entries.filter(e=>e.type==="expense").reduce((a,e)=>a+(+e.amt||0),0),0);
  const fProfit=fInc-fExp;
  return <div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
      <Card style={{margin:0}}><SH bg={C.purp}>📋 ПЛАН</SH>
        <div style={{padding:"12px 14px"}}>
          {[{l:"Выручка",v:pRev,c:C.green},{l:"ФОТ мастеров",v:-pFot,c:C.pink},{l:"Расходы",v:-pFixed,c:C.pink},{l:"Прибыль",v:pProfit,c:pProfit>=0?C.green:C.pink}].map(({l,v,c})=><div key={l} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #f5f5f5",fontSize:13}}><span style={{color:"#666"}}>{l}</span><span style={{fontWeight:800,color:c}}>{v<0?"−":"+"}{fA(Math.abs(v))}</span></div>)}
        </div>
      </Card>
      <Card style={{margin:0}}><SH bg={fProfit>=0?C.green:C.pink}>✅ ФАКТ</SH>
        <div style={{padding:"12px 14px"}}>
          {[{l:"Доходы",v:fInc,c:C.green},{l:"Расходы",v:-fExp,c:C.pink},{l:"Прибыль",v:fProfit,c:fProfit>=0?C.green:C.pink}].map(({l,v,c})=><div key={l} style={{display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid #f5f5f5",fontSize:13}}><span style={{color:"#666"}}>{l}</span><span style={{fontWeight:800,color:c}}>{v<0?"−":"+"}{fA(Math.abs(v))}</span></div>)}
          {S.daily.length===0&&<div style={{fontSize:11,color:"#bbb",textAlign:"center",paddingTop:8}}>Нет данных</div>}
        </div>
      </Card>
    </div>
    <Card><SH bg={C.pink}>💅 По направлениям (план)</SH>
      <div style={{padding:"12px 16px"}}>
        {[...calc].filter(c=>c.on&&c.rev>0).sort((a,b)=>b.rev-a.rev).map((c,i)=><div key={c.id} style={{marginBottom:12}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:4}}><span style={{fontWeight:700}}>{c.emoji} {c.name}</span><span style={{fontWeight:800,color:C.pink}}>{fA(c.rev)}</span></div>
          <div style={{background:"#f0f0f0",borderRadius:6,height:8}}><div style={{width:`${pRev>0?c.rev/pRev*100:0}%`,height:"100%",background:`linear-gradient(90deg,${C.pinkL},${C.pink})`,borderRadius:6}}/></div>
        </div>)}
      </div>
    </Card>
  </div>;
}

// ═══════════════════════════════════════════════
//  FINANCIAL MODEL
// ═══════════════════════════════════════════════
function FinModel({S}){
  const [sub,sSub]=useState("zones");
  const [addZ,sAddZ]=useState(false);
  const [addE,sAddE]=useState(false);
  const [nz,sNz]=useState({name:"",emoji:"✨",spots:1,price:200,cpm:4,sal:40});
  const [ne,sNe]=useState({name:"",amt:""});
  const updZ=(id,f,v)=>S.setZones(z=>z.map(x=>x.id===id?{...x,[f]:v}:x));
  const togZ=id=>S.setZones(z=>z.map(x=>x.id===id?{...x,on:!x.on}:x));
  const delZ=id=>S.setZones(z=>z.filter(x=>x.id!==id));
  const saveZ=()=>{if(!nz.name.trim())return;S.setZones(z=>[...z,{...nz,id:uid(),on:true}]);sNz({name:"",emoji:"✨",spots:1,price:200,cpm:4,sal:40});sAddZ(false);};
  const updE=(id,f,v)=>S.setExp(e=>e.map(x=>x.id===id?{...x,[f]:v}:x));
  const delE=id=>S.setExp(e=>e.filter(x=>x.id!==id));
  const saveE=()=>{if(!ne.name||!ne.amt)return;S.setExp(e=>[...e,{id:uid(),name:ne.name,amt:+ne.amt}]);sNe({name:"",amt:""});sAddE(false);};
  const calc=useMemo(()=>S.zones.map(z=>{if(!z.on||!z.spots)return{...z,clients:0,maxC:0,load:0,rev:0,fot:0,hire:0};const maxC=z.spots*MAX_CPM,clients=z.spots*z.cpm,load=Math.round(clients/maxC*100),rev=clients*z.price*S.days,fot=rev*z.sal/100,hire=Math.ceil(z.spots*1.4);return{...z,clients,maxC,load,rev,fot,hire};}),[S.zones,S.days]);
  const tRev=calc.reduce((s,c)=>s+c.rev,0),tFot=calc.reduce((s,c)=>s+c.fot,0),tFixed=S.exp.reduce((s,e)=>s+(+e.amt||0),0),tExp=tFot+tFixed,profit=tRev-tExp,ok=profit>=0;
  return <div>
    <Card><div style={{padding:"12px 16px",display:"flex",alignItems:"center",gap:12}}><span style={{fontSize:13,fontWeight:700,color:"#555",whiteSpace:"nowrap"}}>📅 Дней в месяц</span><input type="range" min={20} max={30} value={S.days} onChange={e=>S.setDays(+e.target.value)} style={{flex:1,accentColor:C.pink}}/><div style={{background:C.pinkL,borderRadius:8,padding:"4px 12px",fontWeight:900,fontSize:17,color:C.pink,minWidth:36,textAlign:"center"}}>{S.days}</div></div></Card>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:14}}>
      {[{id:"zones",l:"Зоны"},{id:"pl",l:"P&L"},{id:"exp",l:"Расходы"}].map(t=><button key={t.id} onClick={()=>sSub(t.id)} style={{padding:"10px 4px",borderRadius:10,border:"none",cursor:"pointer",fontWeight:700,fontSize:13,background:sub===t.id?C.pink:C.white,color:sub===t.id?C.white:"#777",boxShadow:sub===t.id?`0 3px 12px ${C.pink}55`:"0 2px 8px rgba(0,0,0,.06)"}}>{t.l}</button>)}
    </div>
    {sub==="zones"&&<div>
      {S.zones.map(z=>{const c=calc.find(x=>x.id===z.id);return <Card key={z.id} bdr={`2px solid ${z.on?"#F2B8C6":"#eee"}`}>
        <div style={{background:z.on?C.pinkL:"#f5f5f5",padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:22}}>{z.emoji}</span><div><div style={{fontWeight:800,fontSize:14}}>{z.name}</div><div style={{fontSize:11,color:"#888"}}>{z.on?`${c.clients} кл/день · макс ${c.maxC}`:"— откл."}</div></div></div>
          <div style={{display:"flex",alignItems:"center",gap:10}}><div style={{textAlign:"right"}}><div style={{fontSize:15,fontWeight:900,color:z.on?C.pink:"#bbb"}}>{z.on?fA(c.rev):"—"}</div>{z.on&&<div style={{fontSize:10,color:"#888"}}>/мес</div>}</div><Tog on={z.on} fn={()=>togZ(z.id)}/><button onClick={()=>delZ(z.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#ccc",fontSize:18,padding:0}}>✕</button></div>
        </div>
        {z.on&&<div style={{padding:"12px 16px"}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:10}}>
            {[["Мест","spots",0,20],["Цена AED","price",1,5000],["Кл/мастер","cpm",1,MAX_CPM],["% зарплата","sal",1,70]].map(([l,f,mn,mx])=><div key={f}><Lbl c={l}/><NI value={z[f]} onChange={v=>updZ(z.id,f,v)} min={mn} max={mx}/></div>)}
          </div>
          <LoadBar pct={c.load}/>
          <div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:10}}>
            <Pill c={`День: ${fA(c.rev/S.days)}`}/>
            <Pill c={`ФОТ: ${fA(c.fot)}`} bg={C.purpL} col={C.purp}/>
            <Pill c={`Прибыль: ${fA(c.rev-c.fot)}`} bg={C.greenL} col={C.green}/>
          </div>
        </div>}
      </Card>;})}
      {!addZ?<button onClick={()=>sAddZ(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить направление</button>
      :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
        <div style={{fontWeight:800,color:C.pink,marginBottom:14,fontSize:14}}>Новое направление</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 60px",gap:10,marginBottom:12}}><div><Lbl c="Название"/><input value={nz.name} onChange={e=>sNz(n=>({...n,name:e.target.value}))} placeholder="Массаж" style={inpStyle}/></div><div><Lbl c="Значок"/><input value={nz.emoji} onChange={e=>sNz(n=>({...n,emoji:e.target.value}))} style={{...inpStyle,textAlign:"center",fontSize:20}}/></div></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14}}>{[["Мест","spots",1,20],["Цена","price",1,5000],["Кл/мастер","cpm",1,MAX_CPM],["% зарплата","sal",1,70]].map(([l,f,mn,mx])=><div key={f}><Lbl c={l}/><NI value={nz[f]} onChange={v=>sNz(n=>({...n,[f]:v}))} min={mn} max={mx}/></div>)}</div>
        <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={saveZ} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAddZ(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
      </div></Card>}
    </div>}
    {sub==="pl"&&<div>
      <Card>{[{l:"💰 ВЫРУЧКА",v:tRev,bold:true,lbg:C.greenL,lc:C.green,vc:C.green,big:true},"gap",...calc.filter(c=>c.on&&c.rev>0).map(c=>({l:`  ${c.emoji} ${c.name}`,v:c.rev,lbg:C.white,lc:"#555",vc:"#555"})),"gap",{l:"👩‍🎨 ФОТ",v:-tFot,bold:true,lbg:C.pinkL,lc:"#555",vc:C.pink},"gap",{l:"🔒 Расходы",v:-tFixed,bold:true,lbg:C.pinkL,lc:"#555",vc:C.pink},"gap",{l:"📋 ИТОГО РАСХОДЫ",v:-tExp,bold:true,lbg:"#FFF0F2",lc:C.pink,vc:C.pink,big:true},"gap",{l:"✅ ЧИСТАЯ ПРИБЫЛЬ",v:profit,bold:true,lbg:ok?C.greenL:"#FFF0F2",lc:ok?C.green:C.pink,vc:ok?C.green:C.pink,big:true}].map((row,i)=>{if(row==="gap")return <div key={i} style={{height:5,background:"#f5f5f5"}}/>;return <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:row.big?"14px 18px":"8px 18px",background:row.lbg||C.white,borderBottom:"1px solid #f5f5f5"}}><span style={{fontSize:row.big?14:13,fontWeight:row.bold?800:400,color:row.lc||C.dark}}>{row.l}</span><span style={{fontSize:row.big?20:13,fontWeight:row.bold?900:500,color:row.vc||C.dark}}>{row.v<0?"−":"+"}{fA(Math.abs(row.v))}</span></div>;})}
        <div style={{display:"flex",justifyContent:"space-between",padding:"12px 18px",background:ok?"#D4EDE2":"#FDE8EC"}}><span style={{fontWeight:700,fontSize:13,color:ok?C.green:C.pink}}>📈 Маржа</span><span style={{fontWeight:900,fontSize:16,color:ok?C.green:C.pink}}>{tRev>0?Math.round(profit/tRev*100):0}%</span></div>
      </Card>
    </div>}
    {sub==="exp"&&<Card><SH bg={C.purp}>🔒 Расходы</SH>
      <div style={{padding:"12px 16px"}}>
        {S.exp.map(e=><div key={e.id} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:"1px solid #f5f5f5"}}>
          <input value={e.name} onChange={ev=>updE(e.id,"name",ev.target.value)} style={{flex:1,padding:"8px 10px",border:"1.5px solid #E0C8D0",borderRadius:9,fontSize:13,outline:"none"}}/>
          <input type="number" value={e.amt} onChange={ev=>updE(e.id,"amt",+ev.target.value||0)} onFocus={ev=>ev.target.select()} style={{width:110,padding:"8px 10px",border:"1.5px solid #E0C8D0",borderRadius:9,fontSize:13,fontWeight:700,textAlign:"right",outline:"none"}}/>
          <span style={{fontSize:11,color:"#aaa"}}>AED</span>
          <button onClick={()=>delE(e.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#ccc",fontSize:18}}>✕</button>
        </div>)}
        <div style={{display:"flex",justifyContent:"space-between",paddingTop:10,fontWeight:800,fontSize:14,marginBottom:14}}><span>Итого</span><span style={{color:C.purp}}>{fA(tFixed)}</span></div>
        {!addE?<button onClick={()=>sAddE(true)} style={{width:"100%",padding:11,background:"transparent",border:"2px dashed #E0C8D0",borderRadius:10,color:C.pink,fontSize:13,fontWeight:700,cursor:"pointer"}}>＋ Добавить расход</button>
        :<div style={{background:"#FDF0F3",borderRadius:12,padding:14}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 110px",gap:10,marginBottom:10}}><div><Lbl c="Название"/><input value={ne.name} onChange={e=>sNe(n=>({...n,name:e.target.value}))} placeholder="Название" style={inpStyle}/></div><div><Lbl c="Сумма AED"/><input type="number" value={ne.amt} onChange={e=>sNe(n=>({...n,amt:e.target.value}))} placeholder="0" style={{...inpStyle,fontWeight:700,textAlign:"right"}}/></div></div>
          <div style={{display:"flex",gap:8}}><Btn c="Добавить" fn={saveE} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAddE(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
        </div>}
      </div>
    </Card>}
  </div>;
}

// ═══════════════════════════════════════════════
//  SERVICES
// ═══════════════════════════════════════════════
function Services({S}){
  const [adding,sAdding]=useState(false);
  const [ns,sNs]=useState({name:"",price:"",zid:1});
  const save=()=>{if(!ns.name||!ns.price)return;S.setServices(sv=>[...sv,{id:uid(),...ns,price:+ns.price}]);sNs({name:"",price:"",zid:1});sAdding(false);};
  return <div>
    {S.zones.filter(z=>z.on).map(z=><Card key={z.id}><SH bg={C.pink}>{z.emoji} {z.name}</SH>
      <div style={{padding:"12px 16px"}}>
        {S.services.filter(s=>s.zid===z.id).length===0&&<div style={{fontSize:12,color:"#bbb",textAlign:"center",padding:"8px 0"}}>Нет услуг</div>}
        {S.services.filter(s=>s.zid===z.id).map(s=><div key={s.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 0",borderBottom:"1px solid #f5f5f5"}}>
          <span style={{fontSize:14}}>{s.name}</span>
          <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontWeight:800,color:C.pink}}>{fA(s.price)}</span><button onClick={()=>S.setServices(sv=>sv.filter(x=>x.id!==s.id))} style={{background:"none",border:"none",cursor:"pointer",color:"#ddd",fontSize:16}}>✕</button></div>
        </div>)}
      </div>
    </Card>)}
    {!adding?<button onClick={()=>sAdding(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить услугу</button>
    :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
      <div style={{fontWeight:800,color:C.pink,marginBottom:14}}>Новая услуга</div>
      <div style={{marginBottom:10}}><Lbl c="Направление"/><select value={ns.zid} onChange={e=>sNs(n=>({...n,zid:+e.target.value}))} style={{...inpStyle,textAlign:"left",fontWeight:400}}>{S.zones.filter(z=>z.on).map(z=><option key={z.id} value={z.id}>{z.emoji} {z.name}</option>)}</select></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 120px",gap:10,marginBottom:14}}><div><Lbl c="Название"/><input value={ns.name} onChange={e=>sNs(n=>({...n,name:e.target.value}))} placeholder="Маникюр + дизайн" style={inpStyle}/></div><div><Lbl c="Цена AED"/><input type="number" value={ns.price} onChange={e=>sNs(n=>({...n,price:e.target.value}))} placeholder="0" style={{...inpStyle,fontWeight:700,textAlign:"right"}}/></div></div>
      <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={save} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAdding(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
    </div></Card>}
  </div>;
}

// ═══════════════════════════════════════════════
//  SCRIPTS
// ═══════════════════════════════════════════════
function Scripts({S,isOwner}){
  const [cat,sCat]=useState("Все");
  const [edit,sEdit]=useState(null);
  const [adding,sAdding]=useState(false);
  const [ns,sNs]=useState({cat:"Запись",title:"",text:""});
  const cats=["Все",...[...new Set(S.scripts.map(s=>s.cat))]];
  const filtered=cat==="Все"?S.scripts:S.scripts.filter(s=>s.cat===cat);
  const save=()=>{if(!ns.title||!ns.text)return;S.setScripts(sc=>[...sc,{id:uid(),...ns}]);sNs({cat:"Запись",title:"",text:""});sAdding(false);};
  const saveEdit=()=>{S.setScripts(sc=>sc.map(s=>s.id===edit.id?edit:s));sEdit(null);};
  return <div>
    <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:14}}>
      {cats.map(c=><button key={c} onClick={()=>sCat(c)} style={{padding:"7px 14px",borderRadius:20,border:"none",cursor:"pointer",fontWeight:700,fontSize:12,background:cat===c?C.pink:C.white,color:cat===c?C.white:"#777"}}>{c}</button>)}
    </div>
    {filtered.map(s=><Card key={s.id}><div style={{padding:"14px 16px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
        <div><Pill c={s.cat} bg={C.purpL} col={C.purp}/><div style={{fontWeight:800,fontSize:15,marginTop:6}}>{s.title}</div></div>
        {isOwner&&<div style={{display:"flex",gap:8}}><button onClick={()=>sEdit({...s})} style={{background:C.pinkL,border:"none",borderRadius:8,padding:"6px 12px",color:C.pink,fontWeight:700,fontSize:12,cursor:"pointer"}}>✏️ Изм.</button><button onClick={()=>S.setScripts(sc=>sc.filter(x=>x.id!==s.id))} style={{background:"#f5f5f5",border:"none",borderRadius:8,padding:"6px 10px",color:"#ccc",fontSize:14,cursor:"pointer"}}>✕</button></div>}
      </div>
      <div style={{background:"#f9f9f9",borderRadius:10,padding:"12px 14px",fontSize:13,color:"#444",lineHeight:1.7,whiteSpace:"pre-wrap"}}>{s.text}</div>
      <button onClick={()=>navigator.clipboard?.writeText(s.text)} style={{marginTop:8,background:C.greenL,border:"none",borderRadius:8,padding:"6px 14px",color:C.green,fontWeight:700,fontSize:12,cursor:"pointer"}}>📋 Копировать</button>
    </div></Card>)}
    {edit&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}>
      <div style={{background:C.white,borderRadius:18,padding:20,width:"100%",maxWidth:500}}>
        <div style={{fontWeight:800,color:C.pink,marginBottom:14,fontSize:15}}>✏️ Редактировать скрипт</div>
        <Lbl c="Название"/><input value={edit.title} onChange={e=>sEdit(x=>({...x,title:e.target.value}))} style={{...inpStyle,marginBottom:10,textAlign:"left",fontWeight:400}}/>
        <Lbl c="Текст"/><textarea value={edit.text} onChange={e=>sEdit(x=>({...x,text:e.target.value}))} rows={6} style={{...inpStyle,textAlign:"left",fontWeight:400,resize:"vertical",marginBottom:14}}/>
        <div style={{display:"flex",gap:10}}><Btn c="Сохранить" fn={saveEdit} style={{flex:1}}/><Btn c="Отмена" fn={()=>sEdit(null)} bg="#eee" col="#888" style={{flex:1}}/></div>
      </div>
    </div>}
    {isOwner&&(!adding?<button onClick={()=>sAdding(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить скрипт</button>
    :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
      <div style={{fontWeight:800,color:C.pink,marginBottom:14}}>Новый скрипт</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
        <div><Lbl c="Категория"/><input value={ns.cat} onChange={e=>sNs(n=>({...n,cat:e.target.value}))} placeholder="Запись..." style={inpStyle}/></div>
        <div><Lbl c="Название"/><input value={ns.title} onChange={e=>sNs(n=>({...n,title:e.target.value}))} placeholder="Входящий запрос" style={inpStyle}/></div>
      </div>
      <Lbl c="Текст скрипта"/><textarea value={ns.text} onChange={e=>sNs(n=>({...n,text:e.target.value}))} rows={5} placeholder="Текст сообщения..." style={{...inpStyle,textAlign:"left",fontWeight:400,resize:"vertical",marginBottom:14}}/>
      <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={save} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAdding(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
    </div></Card>)}
  </div>;
}

// ═══════════════════════════════════════════════
//  REGULATIONS
// ═══════════════════════════════════════════════
function Regulations({S,isOwner}){
  const [edit,sEdit]=useState(null);
  const [adding,sAdding]=useState(false);
  const [nr,sNr]=useState({role:"",title:"",text:""});
  const saveNew=()=>{if(!nr.title||!nr.text)return;S.setRegs(r=>[...r,{id:uid(),...nr}]);sNr({role:"",title:"",text:""});sAdding(false);};
  const saveEdit=()=>{S.setRegs(r=>r.map(x=>x.id===edit.id?edit:x));sEdit(null);};
  return <div>
    {S.regs.map(r=><Card key={r.id}><div style={{padding:"14px 16px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
        <div><Pill c={r.role} bg={C.purpL} col={C.purp}/><div style={{fontWeight:800,fontSize:15,marginTop:6}}>{r.title}</div></div>
        {isOwner&&<div style={{display:"flex",gap:8}}><button onClick={()=>sEdit({...r})} style={{background:C.pinkL,border:"none",borderRadius:8,padding:"6px 12px",color:C.pink,fontWeight:700,fontSize:12,cursor:"pointer"}}>✏️ Изм.</button><button onClick={()=>S.setRegs(rg=>rg.filter(x=>x.id!==r.id))} style={{background:"#f5f5f5",border:"none",borderRadius:8,padding:"6px 10px",color:"#ccc",fontSize:14,cursor:"pointer"}}>✕</button></div>}
      </div>
      <div style={{background:"#f9f9f9",borderRadius:10,padding:"12px 14px",fontSize:13,color:"#444",lineHeight:1.8,whiteSpace:"pre-wrap"}}>{r.text}</div>
    </div></Card>)}
    {edit&&<div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:200,padding:16}}>
      <div style={{background:C.white,borderRadius:18,padding:20,width:"100%",maxWidth:500,maxHeight:"90vh",overflowY:"auto"}}>
        <div style={{fontWeight:800,color:C.pink,marginBottom:14,fontSize:15}}>✏️ Редактировать регламент</div>
        <Lbl c="Должность"/><input value={edit.role} onChange={e=>sEdit(x=>({...x,role:e.target.value}))} style={{...inpStyle,marginBottom:10,textAlign:"left",fontWeight:400}}/>
        <Lbl c="Заголовок"/><input value={edit.title} onChange={e=>sEdit(x=>({...x,title:e.target.value}))} style={{...inpStyle,marginBottom:10,textAlign:"left",fontWeight:400}}/>
        <Lbl c="Текст регламента"/><textarea value={edit.text} onChange={e=>sEdit(x=>({...x,text:e.target.value}))} rows={10} style={{...inpStyle,textAlign:"left",fontWeight:400,resize:"vertical",marginBottom:14}}/>
        <div style={{display:"flex",gap:10}}><Btn c="Сохранить" fn={saveEdit} style={{flex:1}}/><Btn c="Отмена" fn={()=>sEdit(null)} bg="#eee" col="#888" style={{flex:1}}/></div>
      </div>
    </div>}
    {isOwner&&(!adding?<button onClick={()=>sAdding(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить регламент</button>
    :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
      <div style={{fontWeight:800,color:C.pink,marginBottom:14}}>Новый регламент</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
        <div><Lbl c="Должность"/><input value={nr.role} onChange={e=>sNr(n=>({...n,role:e.target.value}))} placeholder="Мастер..." style={inpStyle}/></div>
        <div><Lbl c="Заголовок"/><input value={nr.title} onChange={e=>sNr(n=>({...n,title:e.target.value}))} placeholder="Регламент..." style={inpStyle}/></div>
      </div>
      <Lbl c="Текст"/><textarea value={nr.text} onChange={e=>sNr(n=>({...n,text:e.target.value}))} rows={8} placeholder="1. Приход за 15 минут&#10;2. ..." style={{...inpStyle,textAlign:"left",fontWeight:400,resize:"vertical",marginBottom:14}}/>
      <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={saveNew} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAdding(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
    </div></Card>)}
  </div>;
}

// ═══════════════════════════════════════════════
//  SUPPLIERS
// ═══════════════════════════════════════════════
function Suppliers({S}){
  const [adding,sAdding]=useState(false);
  const [ns,sNs]=useState({name:"",cat:"Расходники",contact:"",items:"",terms:"",rating:5,notes:""});
  const save=()=>{if(!ns.name)return;S.setSuppliers(sv=>[...sv,{id:uid(),...ns}]);sNs({name:"",cat:"Расходники",contact:"",items:"",terms:"",rating:5,notes:""});sAdding(false);};
  return <div>
    {S.suppliers.map(s=><Card key={s.id}><div style={{padding:"14px 16px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:10}}>
        <div><div style={{fontWeight:800,fontSize:16}}>{s.name}</div><Pill c={s.cat} bg={C.blueL} col={C.blue}/></div>
        <div style={{display:"flex",gap:4}}>{[1,2,3,4,5].map(i=><span key={i} style={{fontSize:16,color:i<=s.rating?"#FFB300":"#ddd"}}>★</span>)}</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,fontSize:13}}>
        {[["📞 Контакт",s.contact],["🛒 Товары",s.items],["📋 Условия",s.terms],["📝 Заметки",s.notes]].map(([l,v])=>v?<div key={l} style={{background:C.gray,borderRadius:8,padding:"8px 10px"}}><div style={{fontSize:10,color:"#888",fontWeight:700,marginBottom:2}}>{l}</div><div style={{color:C.dark}}>{v}</div></div>:null)}
      </div>
      <button onClick={()=>S.setSuppliers(sv=>sv.filter(x=>x.id!==s.id))} style={{marginTop:10,background:"#f5f5f5",border:"none",borderRadius:8,padding:"6px 12px",color:"#ccc",fontSize:12,cursor:"pointer"}}>Удалить</button>
    </div></Card>)}
    {!adding?<button onClick={()=>sAdding(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить поставщика</button>
    :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
      <div style={{fontWeight:800,color:C.pink,marginBottom:14}}>Новый поставщик</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
        {[["Название","name","ООО NailPro"],["Категория","cat","Расходники"],["Контакт","contact","+971..."],["Товары","items","Гель-лаки..."],["Условия","terms","Доставка 2 дня"],["Заметки","notes","Надёжный..."]].map(([l,f,ph])=><div key={f}><Lbl c={l}/><input value={ns[f]} onChange={e=>sNs(n=>({...n,[f]:e.target.value}))} placeholder={ph} style={inpStyle}/></div>)}
      </div>
      <div style={{marginBottom:14}}><Lbl c="Рейтинг"/><div style={{display:"flex",gap:8}}>{[1,2,3,4,5].map(i=><span key={i} onClick={()=>sNs(n=>({...n,rating:i}))} style={{fontSize:28,cursor:"pointer",color:i<=ns.rating?"#FFB300":"#ddd"}}>★</span>)}</div></div>
      <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={save} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAdding(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
    </div></Card>}
  </div>;
}

// ═══════════════════════════════════════════════
//  STOCK
// ═══════════════════════════════════════════════
function Stock({S}){
  const [adding,sAdding]=useState(false);
  const [ns,sNs]=useState({name:"",qty:10,min:5,unit:"шт"});
  const save=()=>{if(!ns.name)return;S.setStock(st=>[...st,{id:uid(),...ns}]);sNs({name:"",qty:10,min:5,unit:"шт"});sAdding(false);};
  const updS=(id,f,v)=>S.setStock(st=>st.map(x=>x.id===id?{...x,[f]:v}:x));
  return <div>
    <Card><SH bg={C.gold}>📦 Склад / Расходники</SH>
      <div style={{padding:"12px 16px"}}>
        {S.stock.map(s=>{const low=s.qty<=s.min;return <div key={s.id} style={{padding:"12px 0",borderBottom:"1px solid #f5f5f5"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <div><div style={{fontWeight:700,fontSize:14}}>{s.name}</div><div style={{fontSize:11,color:"#888"}}>Минимум: {s.min} {s.unit}</div></div>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <button onClick={()=>updS(s.id,"qty",Math.max(0,s.qty-1))} style={{width:28,height:28,borderRadius:8,border:`1px solid ${C.pinkL}`,background:C.white,cursor:"pointer",fontSize:16,fontWeight:700,color:C.pink}}>-</button>
              <span style={{fontWeight:900,fontSize:18,color:low?C.pink:C.green,minWidth:40,textAlign:"center"}}>{s.qty} {s.unit}</span>
              <button onClick={()=>updS(s.id,"qty",s.qty+1)} style={{width:28,height:28,borderRadius:8,border:`1px solid ${C.greenL}`,background:C.white,cursor:"pointer",fontSize:16,fontWeight:700,color:C.green}}>+</button>
              <button onClick={()=>S.setStock(st=>st.filter(x=>x.id!==s.id))} style={{background:"none",border:"none",cursor:"pointer",color:"#ddd",fontSize:16}}>✕</button>
            </div>
          </div>
          {low&&<div style={{background:C.goldL,borderRadius:8,padding:"6px 10px",fontSize:12,color:C.gold,fontWeight:600}}>⚠️ Заканчивается! Пора заказать</div>}
          <div style={{background:"#f0f0f0",borderRadius:6,height:6,marginTop:6}}><div style={{width:`${Math.min(s.qty/s.min*50,100)}%`,height:"100%",background:low?C.gold:C.green,borderRadius:6}}/></div>
        </div>;})}
      </div>
    </Card>
    {!adding?<button onClick={()=>sAdding(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить позицию</button>
    :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
      <div style={{fontWeight:800,color:C.pink,marginBottom:14}}>Новая позиция</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 80px 80px 70px",gap:10,marginBottom:14}}>
        {[["Название","name","text","Гель-лак..."],["Кол-во","qty","num",""],["Минимум","min","num",""],["Единица","unit","text","шт"]].map(([l,f,t,ph])=><div key={f}><Lbl c={l}/>{t==="num"?<NI value={ns[f]} onChange={v=>sNs(n=>({...n,[f]:v}))} min={0} max={9999}/>:<input value={ns[f]} onChange={e=>sNs(n=>({...n,[f]:e.target.value}))} placeholder={ph} style={inpStyle}/>}</div>)}
      </div>
      <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={save} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAdding(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
    </div></Card>}
  </div>;
}

// ═══════════════════════════════════════════════
//  TASKS
// ═══════════════════════════════════════════════
function Tasks({S,isOwner}){
  const [adding,sAdding]=useState(false);
  const [nt,sNt]=useState({text:"",priority:"med",date:tod()});
  const save=()=>{if(!nt.text)return;S.setTasks(t=>[...t,{id:uid(),...nt,done:false}]);sNt({text:"",priority:"med",date:tod()});sAdding(false);};
  const tog=id=>S.setTasks(t=>t.map(x=>x.id===id?{...x,done:!x.done}:x));
  const del=id=>S.setTasks(t=>t.filter(x=>x.id!==id));
  const pColors={high:[C.pink,C.pinkL],med:[C.gold,C.goldL],low:[C.green,C.greenL]};
  const pLabels={high:"Срочно",med:"Обычная",low:"Низкий"};
  const open=S.tasks.filter(t=>!t.done),done=S.tasks.filter(t=>t.done);
  return <div>
    <Card><SH bg={C.purp}>📋 Открытые задачи ({open.length})</SH>
      <div style={{padding:"12px 16px"}}>
        {open.length===0&&<div style={{fontSize:12,color:"#bbb",textAlign:"center",padding:"8px 0"}}>Нет задач 🎉</div>}
        {open.map(t=>{const[col,bg]=pColors[t.priority]||[C.gray,"#f5f5f5"];return <div key={t.id} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"12px 0",borderBottom:"1px solid #f5f5f5"}}>
          <input type="checkbox" checked={t.done} onChange={()=>tog(t.id)} style={{width:20,height:20,accentColor:C.pink,marginTop:2,cursor:"pointer"}}/>
          <div style={{flex:1}}><div style={{fontWeight:600,fontSize:14,color:C.dark,marginBottom:4}}>{t.text}</div><div style={{display:"flex",gap:8,alignItems:"center"}}><span style={{background:bg,color:col,fontSize:10,fontWeight:700,padding:"2px 8px",borderRadius:12}}>{pLabels[t.priority]}</span><span style={{fontSize:11,color:"#aaa"}}>{fD(t.date)}</span></div></div>
          {isOwner&&<button onClick={()=>del(t.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#ddd",fontSize:16}}>✕</button>}
        </div>;})}
      </div>
    </Card>
    {done.length>0&&<Card><SH bg="#888">✅ Выполнено</SH>
      <div style={{padding:"12px 16px"}}>
        {done.map(t=><div key={t.id} style={{display:"flex",alignItems:"center",gap:12,padding:"9px 0",borderBottom:"1px solid #f5f5f5",opacity:.6}}>
          <input type="checkbox" checked onChange={()=>tog(t.id)} style={{width:20,height:20,accentColor:C.pink,cursor:"pointer"}}/>
          <span style={{fontSize:13,textDecoration:"line-through",color:"#888"}}>{t.text}</span>
          <button onClick={()=>del(t.id)} style={{background:"none",border:"none",cursor:"pointer",color:"#ddd",fontSize:16,marginLeft:"auto"}}>✕</button>
        </div>)}
      </div>
    </Card>}
    {isOwner&&(!adding?<button onClick={()=>sAdding(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить задачу</button>
    :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
      <div style={{fontWeight:800,color:C.pink,marginBottom:14}}>Новая задача</div>
      <div style={{marginBottom:10}}><Lbl c="Задача"/><input value={nt.text} onChange={e=>sNt(n=>({...n,text:e.target.value}))} placeholder="Что нужно сделать?" style={inpStyle}/></div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:14}}>
        <div><Lbl c="Приоритет"/><select value={nt.priority} onChange={e=>sNt(n=>({...n,priority:e.target.value}))} style={{...inpStyle,textAlign:"left",fontWeight:400}}><option value="high">🔴 Срочно</option><option value="med">🟡 Обычная</option><option value="low">🟢 Низкий</option></select></div>
        <div><Lbl c="Дата"/><input type="date" value={nt.date} onChange={e=>sNt(n=>({...n,date:e.target.value}))} style={inpStyle}/></div>
      </div>
      <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={save} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAdding(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
    </div></Card>)}
  </div>;
}

// ═══════════════════════════════════════════════
//  MASTERS management
// ═══════════════════════════════════════════════
function Masters({S}){
  const [adding,sAdding]=useState(false);
  const [nm,sNm]=useState({name:"",zone:"Маникюр",emoji:"💅",sal:40});
  const save=()=>{if(!nm.name)return;S.setMasters(m=>[...m,{id:uid(),...nm}]);sNm({name:"",zone:"Маникюр",emoji:"💅",sal:40});sAdding(false);};
  return <div>
    <Card><SH bg={C.pink}>👩‍🎨 Мастера салона</SH>
      <div style={{padding:"12px 16px"}}>
        {S.masters.map(m=><div key={m.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 0",borderBottom:"1px solid #f5f5f5"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}><span style={{fontSize:24}}>{m.emoji}</span><div><div style={{fontWeight:700,fontSize:14}}>{m.name}</div><div style={{fontSize:11,color:"#888"}}>{m.zone} · {m.sal}%</div></div></div>
          <button onClick={()=>S.setMasters(ms=>ms.filter(x=>x.id!==m.id))} style={{background:"none",border:"none",cursor:"pointer",color:"#ccc",fontSize:18}}>✕</button>
        </div>)}
        {S.masters.length===0&&<div style={{fontSize:12,color:"#bbb",textAlign:"center",padding:"8px 0"}}>Нет мастеров</div>}
      </div>
    </Card>
    {!adding?<button onClick={()=>sAdding(true)} style={{width:"100%",padding:16,background:C.white,border:"2px dashed #E0C8D0",borderRadius:16,color:C.pink,fontSize:14,fontWeight:700,cursor:"pointer"}}>＋ Добавить мастера</button>
    :<Card bdr={`2px solid ${C.pinkL}`}><div style={{padding:18}}>
      <div style={{fontWeight:800,color:C.pink,marginBottom:14}}>Новый мастер</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 60px",gap:10,marginBottom:10}}>
        <div><Lbl c="Имя"/><input value={nm.name} onChange={e=>sNm(n=>({...n,name:e.target.value}))} placeholder="Имя мастера" style={inpStyle}/></div>
        <div><Lbl c="Значок"/><input value={nm.emoji} onChange={e=>sNm(n=>({...n,emoji:e.target.value}))} style={{...inpStyle,textAlign:"center",fontSize:20}}/></div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 80px",gap:10,marginBottom:14}}>
        <div><Lbl c="Направление"/><input value={nm.zone} onChange={e=>sNm(n=>({...n,zone:e.target.value}))} placeholder="Маникюр" style={inpStyle}/></div>
        <div><Lbl c="% зарплата"/><NI value={nm.sal} onChange={v=>sNm(n=>({...n,sal:v}))} min={1} max={70}/></div>
      </div>
      <div style={{display:"flex",gap:10}}><Btn c="Добавить" fn={save} style={{flex:1}}/><Btn c="Отмена" fn={()=>sAdding(false)} bg="#eee" col="#888" style={{flex:1}}/></div>
    </div></Card>}
  </div>;
}

// ═══════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════
const OWNER_TABS=[
  {id:"dash",icon:"🏠",label:"Главная"},
  {id:"masters_rep",icon:"💅",label:"Мастера"},
  {id:"daily",icon:"📅",label:"День"},
  {id:"monthly",icon:"📊",label:"Месяц"},
  {id:"model",icon:"💡",label:"Модель"},
];
const OWNER_MORE=[
  {id:"services",icon:"💅",label:"Услуги"},
  {id:"scripts",icon:"📝",label:"Скрипты"},
  {id:"regs",icon:"📋",label:"Регламенты"},
  {id:"suppliers",icon:"🚚",label:"Поставщики"},
  {id:"stock",icon:"📦",label:"Склад"},
  {id:"tasks",icon:"✅",label:"Задачи"},
  {id:"masters_mgmt",icon:"👩‍🎨",label:"Мастера"},
];
const ADMIN_TABS=[
  {id:"dash",icon:"🏠",label:"Главная"},
  {id:"daily",icon:"📅",label:"День"},
  {id:"services",icon:"💅",label:"Услуги"},
  {id:"scripts",icon:"📝",label:"Скрипты"},
  {id:"regs",icon:"📋",label:"Регламенты"},
  {id:"stock",icon:"📦",label:"Склад"},
  {id:"tasks",icon:"✅",label:"Задачи"},
];

export default function App(){
  const [user,sUser]=useState(null);
  const [tab,sTab]=useState("dash");
  const [showMore,sShowMore]=useState(false);
  const [zones,setZones]=useState(DEF_ZONES);
  const [exp,setExp]=useState(DEF_EXP);
  const [services,setServices]=useState(DEF_SERVICES);
  const [masters,setMasters]=useState(DEF_MASTERS);
  const [scripts,setScripts]=useState(DEF_SCRIPTS);
  const [regs,setRegs]=useState(DEF_REGS);
  const [suppliers,setSuppliers]=useState(DEF_SUPPLIERS);
  const [stock,setStock]=useState(DEF_STOCK);
  const [tasks,setTasks]=useState(DEF_TASKS);
  const [days,setDays]=useState(26);
  const [daily,setDaily]=useState([]);

  if(!user)return <Login onLogin={u=>{sUser(u);sTab("dash");}}/>;

  const S={zones,setZones,exp,setExp,services,setServices,masters,setMasters,scripts,setScripts,regs,setRegs,suppliers,setSuppliers,stock,setStock,tasks,setTasks,days,setDays,daily,setDaily};
  const isOwner=user.role==="owner";
  const mainTabs=isOwner?OWNER_TABS:ADMIN_TABS;
  const moreTabs=isOwner?OWNER_MORE:[];
  const allAdminTabs=ADMIN_TABS;

  const go=t=>{sTab(t);sShowMore(false);};

  return <div style={{fontFamily:"'Segoe UI',system-ui,sans-serif",background:"#F7EFF2",minHeight:"100vh",paddingBottom:80}}>
    {/* Top bar */}
    <div style={{background:`linear-gradient(90deg,${C.pink},${C.purp})`,padding:"12px 16px 10px",display:"flex",justifyContent:"space-between",alignItems:"center",position:"sticky",top:0,zIndex:100,boxShadow:"0 2px 10px rgba(0,0,0,.15)"}}>
      <div style={{color:C.white,fontWeight:900,fontSize:16}}>💅 Мой Салон</div>
      <div style={{display:"flex",alignItems:"center",gap:10}}>
        <span style={{color:"rgba(255,255,255,.8)",fontSize:12}}>{user.emoji} {user.name}</span>
        <button onClick={()=>sUser(null)} style={{background:"rgba(255,255,255,.2)",border:"none",borderRadius:8,padding:"5px 10px",color:C.white,fontSize:12,fontWeight:700,cursor:"pointer"}}>Выйти</button>
      </div>
    </div>

    {/* Content */}
    <div style={{maxWidth:760,margin:"0 auto",padding:"16px 12px"}}>
      {tab==="dash"&&<Dashboard S={S} user={user}/>}
      {tab==="masters_rep"&&isOwner&&<MasterReport S={S}/>}
      {tab==="daily"&&<DailyReport S={S}/>}
      {tab==="monthly"&&isOwner&&<MonthPL S={S}/>}
      {tab==="model"&&isOwner&&<FinModel S={S}/>}
      {tab==="services"&&<Services S={S}/>}
      {tab==="scripts"&&<Scripts S={S} isOwner={isOwner}/>}
      {tab==="regs"&&<Regulations S={S} isOwner={isOwner}/>}
      {tab==="suppliers"&&isOwner&&<Suppliers S={S}/>}
      {tab==="stock"&&<Stock S={S}/>}
      {tab==="tasks"&&<Tasks S={S} isOwner={isOwner}/>}
      {tab==="masters_mgmt"&&isOwner&&<Masters S={S}/>}
    </div>

    {/* Bottom nav */}
    <div style={{position:"fixed",bottom:0,left:0,right:0,background:C.white,borderTop:"1px solid #f0f0f0",boxShadow:"0 -4px 20px rgba(0,0,0,.08)",zIndex:100}}>
      <div style={{display:"flex",maxWidth:760,margin:"0 auto"}}>
        {(isOwner?OWNER_TABS:ADMIN_TABS).map(t=><button key={t.id} onClick={()=>go(t.id)} style={{flex:1,padding:"10px 4px 12px",border:"none",background:"transparent",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,borderTop:tab===t.id?`3px solid ${C.pink}`:"3px solid transparent"}}>
          <span style={{fontSize:18}}>{t.icon}</span>
          <span style={{fontSize:9,fontWeight:700,color:tab===t.id?C.pink:"#aaa"}}>{t.label}</span>
        </button>)}
        {isOwner&&<button onClick={()=>sShowMore(x=>!x)} style={{flex:1,padding:"10px 4px 12px",border:"none",background:"transparent",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,borderTop:showMore?`3px solid ${C.purp}`:"3px solid transparent"}}>
          <span style={{fontSize:18}}>☰</span>
          <span style={{fontSize:9,fontWeight:700,color:showMore?C.purp:"#aaa"}}>Ещё</span>
        </button>}
      </div>
      {showMore&&isOwner&&<div style={{background:C.white,borderTop:"1px solid #f0f0f0",padding:"12px 16px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,maxWidth:760,margin:"0 auto"}}>
        {OWNER_MORE.map(t=><button key={t.id} onClick={()=>go(t.id)} style={{padding:"10px 8px",borderRadius:12,border:"none",background:tab===t.id?C.pinkL:C.gray,cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
          <span style={{fontSize:20}}>{t.icon}</span>
          <span style={{fontSize:10,fontWeight:700,color:tab===t.id?C.pink:"#666"}}>{t.label}</span>
        </button>)}
      </div>}
    </div>
  </div>;
}
