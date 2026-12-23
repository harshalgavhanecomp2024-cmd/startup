'use client'
import {useState} from 'react'
import {motion,MotionConfig} from 'framer-motion'
import {Camera,Aperture,Lightbulb,Mic,Plane,Video,Heart,Star,MapPin,X,CheckCircle2,Loader2} from 'lucide-react'

const gear=[['Sony A7 IV','Cameras',1800,'Andheri','FrameHouse Rentals',Camera],['Canon 50mm f/1.2','Lenses',600,'Bandra','LensLoop',Aperture],['Godox SL60W kit','Lighting',750,'Andheri','Glow Studio Supply',Lightbulb],['Rode Wireless GO II','Audio',450,'Powai','SoundCart',Mic],['DJI Mini 4 Pro','Drones',1500,'Bandra','SkyShare',Plane],['DJI RS 3 gimbal','Stabilizers',700,'Powai','FrameHouse Rentals',Video]]
 .map(([name,cat,price,area,by,Icon],i)=>({name,cat,price,area,by,Icon,free:i!==4}))
const pros=[['Aisha Khan','Photographer','Bandra',3500,4.9,5,'Portraits, Products, Lightroom'],['Rohan Mehta','Video editor','Powai',2000,4.8,3,'Reels, Premiere Pro, Colour'],['Neha Iyer','Videographer','Andheri',5000,4.9,6,'Weddings, Brand films, Gimbal'],['Kabir Das','Drone operator','Bandra',4500,4.7,4,'Aerials, Real estate, Events']]
 .map(([name,role,area,price,rate,exp,skills],i)=>({name,role,area,price,rate,exp,skills,free:i!==3}))
const jobs=[['Edit 8 reels for a café launch','Video editor',9000,'Powai'],['Lookbook shoot for a clothing label','Photographer',12000,'Bandra'],['Short film needs a camera operator','Videographer',15000,'Andheri']]
const rupee=n=>'₹'+n.toLocaleString('en-IN')
const tints=['from-iris to-indigo-900','from-amber-400 to-rose-500','from-teal-500 to-indigo-700']

function Modal({title,close,children}){return <div className="fixed inset-0 z-50 grid place-items-end sm:place-items-center bg-ink/60" onClick={close}>
 <motion.div initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} role="dialog" aria-label={title} onClick={e=>e.stopPropagation()} className="card w-full max-w-md max-h-[90vh] overflow-auto">
 <div className="flex justify-between mb-3"><h2 className="text-xl">{title}</h2><button onClick={close} aria-label="Close"><X/></button></div>{children}</motion.div></div>}

function Form({fields,cta,done,onDone,extra}){
 const [v,set]=useState({}),[err,setErr]=useState(''),[state,setState]=useState('')
 const submit=e=>{e.preventDefault()
  const bad=fields.find(([k,,t])=>!v[k]?.trim()||(t==='tel'&&!/^\d{10}$/.test(v[k]))||(t==='email'&&!/^\S+@\S+\.\S+$/.test(v[k]))||(t==='date'&&v[k]<new Date().toLocaleDateString('en-CA')))
  if(bad)return setErr(`Enter a valid ${bad[1].toLowerCase()}.`)
  setErr('');setState('load');setTimeout(()=>{setState('ok');onDone?.(v)},800)}
 if(state==='ok')return <p className="flex gap-2 font-bold text-emerald-700"><CheckCircle2/>{done}</p>
 return <form noValidate onSubmit={submit} className="space-y-3">{fields.map(([k,label,t='text'])=><label key={k} className="block text-sm font-medium">{label}<input type={t} className="field mt-1" value={v[k]||''} onChange={e=>set({...v,[k]:e.target.value})}/></label>)}
 {extra}{err&&<p role="alert" className="text-sm text-rose-600">{err}</p>}<button className="btn w-full flex justify-center" disabled={state==='load'}>{state==='load'?<Loader2 className="animate-spin"/>:cta}</button></form>}

const Pick=({value,set,all,opts,label})=><select aria-label={label} className="field sm:w-auto" value={value} onChange={e=>set(e.target.value)}><option value="">{all}</option>{opts.map(o=><option key={o}>{o}</option>)}</select>

export default function App(){
 const [page,setPage]=useState('Home'),[q,setQ]=useState(''),[area,setArea]=useState(''),[cat,setCat]=useState(''),[modal,setModal]=useState(null),[saved,setSaved]=useState(['Sony A7 IV']),[tab,setTab]=useState('Upcoming'),[applied,setApplied]=useState([]),[unit,setUnit]=useState('Daily'),[qty,setQty]=useState(1),[name,setName]=useState('Priya Sharma')
 const [books,setBooks]=useState([{id:1,title:'Godox SL60W kit',info:'2 days, delivery to Andheri',total:1500,status:'Active'},{id:2,title:'Rohan Mehta, video editor',info:'Reel edit',total:2000,status:'Upcoming'},{id:3,title:'Canon 50mm f/1.2',info:'1 day',total:600,status:'History'}])
 const go=(p,c='')=>{setPage(p);setQ('');setArea('');setCat(c);window.scrollTo(0,0)}
 const add=b=>setBooks(x=>[{id:Date.now(),status:'Upcoming',...b},...x])
 const match=(x,type)=>(!area||x.area===area)&&(!cat||type===cat)&&(x.name+type+(x.skills||'')).toLowerCase().includes(q.toLowerCase())
 const rate=g=>unit==='Hourly'?Math.round(g.price/6):unit==='Weekly'?g.price*5:g.price
 const filters=cats=><div className="flex flex-col sm:flex-row gap-3 my-6"><input className="field" placeholder="Search by name or skill" value={q} onChange={e=>setQ(e.target.value)}/><Pick label="Location" value={area} set={setArea} all="All Mumbai areas" opts={['Andheri','Bandra','Powai']}/><Pick label="Category" value={cat} set={setCat} all="All categories" opts={cats}/></div>
 const empty=<div className="card text-center col-span-full">Nothing matches these filters. <button className="text-iris font-bold" onClick={()=>go(page)}>Clear filters</button></div>

 const gearList=gear.filter(g=>match(g,g.cat)), proList=pros.filter(p=>match(p,p.role))
 const m=modal
 return <MotionConfig reducedMotion="user">
 <header className="sticky top-0 z-40 bg-mist/90 backdrop-blur border-b border-ink/10"><nav className="max-w-6xl mx-auto flex items-center gap-1 overflow-x-auto p-3 text-sm whitespace-nowrap">
  <button onClick={()=>go('Home')} className="mr-auto pr-3 text-xl font-extrabold">Kalaakit<span className="text-sun">●</span></button>
  {['Equipment','Professionals','Work','Partner','Dashboard'].map(p=><button key={p} onClick={()=>go(p)} className={`rounded-full px-3 py-1.5 ${page===p?'bg-ink text-white':''}`}>{p}</button>)}</nav></header>
 <motion.main key={page} initial={{opacity:0}} animate={{opacity:1}} className="max-w-6xl mx-auto px-4 py-8">

 {page==='Home'&&<>
  <section className="grid lg:grid-cols-2 gap-10 items-center py-6">
   <div><h1 className="text-4xl sm:text-6xl font-extrabold leading-tight">Your Creative Vision. Our Resources. One Platform.</h1>
    <p className="my-6 text-lg max-w-lg">Rent professional equipment, connect with creative professionals and bring your content ideas to life, without the expensive setup.</p>
    <div className="flex flex-wrap gap-3"><button className="btn" onClick={()=>go('Equipment')}>Explore Equipment</button><button className="btn alt" onClick={()=>go('Professionals')}>Find Creative Professionals</button></div></div>
   <div className="relative rounded-3xl bg-ink text-white p-8">
    {['top-3 left-3 border-t-2 border-l-2','top-3 right-3 border-t-2 border-r-2','bottom-3 left-3 border-b-2 border-l-2','bottom-3 right-3 border-b-2 border-r-2'].map(c=><span key={c} className={`absolute w-8 h-8 border-sun ${c}`}/>)}
    <h2 className="text-2xl mb-4">One shoot, without buying the kit</h2>
    {[['Own it: camera, lens and lights',300000,100],['Rent it for a day, plus an editor',5150,8]].map(([l,n,w])=><div key={l} className="mb-5"><div className="flex justify-between gap-2 text-sm"><span>{l}</span><b>{rupee(n)}</b></div><motion.div initial={{width:0}} animate={{width:w+'%'}} transition={{duration:1}} className="h-3 mt-2 rounded-full bg-sun"/></div>)}
    <p className="text-xs opacity-70">Illustrative sample prices.</p></div></section>
  <h2 className="text-3xl mt-12 mb-4">How Kalaakit works</h2>
  <div className="grid3">{[['Creators rent gear','Pick equipment nearby, choose a duration, request delivery.','Equipment','Browse gear'],['Creators hire talent','Compare portfolios and prices, then send a request.','Professionals','Meet professionals'],['Professionals earn','Apply to paid projects and build a reputation.','Work','See open projects']].map(([t,d,p,c],i)=><div key={t} className={`rounded-3xl p-6 text-white bg-gradient-to-br ${tints[i]}`}><h3 className="text-xl">{t}</h3><p className="my-3">{d}</p><button className="btn alt" onClick={()=>go(p)}>{c}</button></div>)}</div>
  <h2 className="text-3xl mt-12 mb-4">Explore equipment</h2><div className="flex flex-wrap gap-3">{gear.map(g=><button key={g.cat} onClick={()=>go('Equipment',g.cat)} className="card flex gap-2 hover:shadow-lg"><g.Icon className="text-iris"/>{g.cat}</button>)}</div>
  <h2 className="text-3xl mt-12 mb-4">Why creators choose it</h2><div className="grid3">{[['Lower cost','Pay for the days you shoot instead of buying.'],['One place','Gear, delivery and crew in a single booking flow.'],['New income','Owners earn from idle kit and freelancers find clients.']].map(([t,d])=><div className="card" key={t}><h3 className="text-lg">{t}</h3><p>{d}</p></div>)}</div>
  <div className="card mt-6"><p className="text-lg">“I shot my first brand reel without buying a single light.”</p><p className="text-sm opacity-60">Sample testimonial for demonstration</p></div>
  <div className="mt-6 rounded-3xl bg-sun p-8 flex flex-wrap gap-4 items-center justify-between"><h2 className="text-3xl">Create More. Spend Less. Grow Together.</h2><button className="btn" onClick={()=>setModal({type:'join'})}>Join Kalaakit</button></div></>}

 {page==='Equipment'&&<><h1 className="text-4xl">Rent equipment near you</h1>{filters(gear.map(g=>g.cat))}
  <div className="flex gap-2 mb-5">{['Hourly','Daily','Weekly'].map(u=><button key={u} onClick={()=>setUnit(u)} className={`rounded-full px-4 py-1.5 ${unit===u?'bg-iris text-white':'bg-white'}`}>{u}</button>)}</div>
  <div className="grid3">{gearList.map((g,i)=><div className="card" key={g.name}>
   <div className={`relative h-36 rounded-2xl grid place-items-center bg-gradient-to-br ${tints[i%3]}`}><g.Icon size={64} className="text-white"/><button aria-label="Save" aria-pressed={saved.includes(g.name)} onClick={()=>setSaved(s=>s.includes(g.name)?s.filter(n=>n!==g.name):[...s,g.name])} className="absolute top-2 right-2 bg-white rounded-full p-2"><Heart size={18} className={saved.includes(g.name)?'fill-rose-500 text-rose-500':''}/></button></div>
   <h3 className="text-lg mt-3">{g.name}</h3><p className="text-sm flex gap-1"><MapPin size={16}/>{g.area}, by {g.by}</p><p className={`text-sm ${g.free?'text-emerald-700':'text-rose-600'}`}>{g.free?'Available today':'Booked today'}</p>
   <div className="flex justify-between items-center mt-3"><b>{rupee(rate(g))} / {({Hourly:'hour',Daily:'day',Weekly:'week'})[unit]}</b><button className="btn" disabled={!g.free} onClick={()=>{setQty(1);setModal({type:'rent',g})}}>Book</button></div></div>)}{!gearList.length&&empty}</div></>}

 {page==='Professionals'&&<><h1 className="text-4xl">Find your creative team</h1>{filters(pros.map(p=>p.role))}
  <div className="grid sm:grid-cols-2 gap-4">{proList.map((p,i)=><div className="card" key={p.name}>
   <div className="flex gap-3"><div className={`w-14 h-14 rounded-full grid place-items-center text-white font-bold bg-gradient-to-br ${tints[i%3]}`}>{p.name.split(' ').map(w=>w[0])}</div><div><h3 className="text-lg">{p.name}</h3><p className="text-sm">{p.role}, {p.area}</p><p className="text-sm flex gap-1"><Star size={16} className="fill-sun text-sun"/>{p.rate}, {p.free?'available':'busy this week'}</p></div></div>
   <div className="grid grid-cols-3 gap-2 my-3">{tints.map(t=><div key={t} className={`h-16 rounded-xl bg-gradient-to-tr ${t}`}/>)}</div>
   <div className="flex flex-wrap gap-2 items-center"><b className="mr-auto">From {rupee(p.price)}</b><button className="font-bold text-iris px-3" onClick={()=>setModal({type:'profile',p})}>View profile</button><button className="btn" disabled={!p.free} onClick={()=>setModal({type:'hire',p})}>Hire</button></div></div>)}{!proList.length&&empty}</div></>}

 {page==='Work'&&<div className="grid lg:grid-cols-2 gap-6"><section><h1 className="text-4xl mb-4">Paid creative projects</h1>{jobs.map(([t,r,pay,a])=><div key={t} className="card mb-3"><h3 className="text-lg">{t}</h3><p>{r}, {a}. Budget {rupee(pay)}</p><button className="btn mt-3" disabled={applied.includes(t)} onClick={()=>setApplied([...applied,t])}>{applied.includes(t)?'Applied':'Apply'}</button></div>)}</section>
  <section className="card h-fit"><h2 className="text-2xl mb-3">Join as a professional</h2><Form fields={[['n','Full name'],['s','Main skill'],['e','Email','email'],['u','Portfolio link']]} cta="Create profile" done="Profile created in this demo. You can now apply to projects."/></section></div>}

 {page==='Partner'&&<div className="grid lg:grid-cols-2 gap-8"><section><h1 className="text-4xl">Turn idle gear into income</h1><p className="my-4 text-lg">List your equipment, accept the bookings you want and earn when it is rented. Kalaakit takes a commission on completed rentals.</p><div className="card"><b>Example: {rupee(1800)} a day × 8 days = {rupee(14400)} a month</b><p className="text-sm">Before commission. Illustrative only.</p></div></section>
  <section className="card"><h2 className="text-2xl mb-3">List your equipment</h2><Form fields={[['n','Business or owner name'],['g','Equipment to list'],['p','10-digit phone','tel']]} cta="Send listing" done="Listing received in this demo."/></section></div>}

 {page==='Dashboard'&&<><h1 className="text-4xl">Hi, {name}</h1>
  <div className="grid grid-cols-3 gap-3 my-5">{[['Active',books.filter(b=>b.status==='Active').length],['Upcoming',books.filter(b=>b.status==='Upcoming').length],['Saved',saved.length]].map(([l,n])=><button key={l} onClick={()=>setTab(l)} className="card text-left"><b className="text-3xl">{n}</b><p>{l}</p></button>)}</div>
  <div className="flex gap-2 overflow-x-auto mb-4">{['Active','Upcoming','History','Saved','Profile'].map(t=><button key={t} onClick={()=>setTab(t)} className={`rounded-full px-4 py-1.5 ${tab===t?'bg-ink text-white':'bg-white'}`}>{t}</button>)}</div>
  {tab==='Profile'?<div className="card max-w-md"><Form key={name} fields={[['n','Display name'],['p','10-digit phone','tel']]} cta="Save profile" done="Profile saved." onDone={v=>setName(v.n)}/></div>
  :tab==='Saved'?<div className="space-y-3">{saved.map(s=><div className="card flex justify-between" key={s}>{s}<button className="text-iris font-bold" onClick={()=>go('Equipment')}>View in marketplace</button></div>)}{!saved.length&&<p className="card">No saved gear yet. Tap a heart in Equipment.</p>}</div>
  :<div className="space-y-3">{books.filter(b=>b.status===tab).map(b=><div key={b.id} className="card flex flex-wrap gap-3 justify-between"><div><b>{b.title}</b><p className="text-sm">{b.info}, {rupee(b.total)}</p></div>{tab==='Upcoming'&&<div className="flex gap-3"><span className="text-amber-700">Awaiting confirmation</span><button className="text-rose-600 font-bold" onClick={()=>setModal({type:'cancel',b})}>Cancel</button></div>}</div>)}{!books.some(b=>b.status===tab)&&<p className="card">No {tab.toLowerCase()} bookings.</p>}</div>}</>}
 </motion.main>
 <footer className="text-center text-sm p-8 opacity-60">Prototype with sample data. No real bookings or payments.</footer>

 {m?.type==='rent'&&<Modal title={m.g.name} close={()=>setModal(null)}><Form fields={[['d','Start date','date'],['a','Delivery address'],['p','10-digit phone','tel']]} cta="Request booking" done="Request saved. See it under Dashboard, Upcoming." onDone={v=>add({title:m.g.name,info:`${qty} × ${unit.toLowerCase()} from ${v.d}`,total:rate(m.g)*qty})} extra={<><label className="block text-sm">Duration ({unit.toLowerCase()} units)<input type="number" min="1" max="30" className="field" value={qty} onChange={e=>setQty(Math.min(30,Math.max(1,Math.floor(+e.target.value)||1)))}/></label><b className="block">Total {rupee(rate(m.g)*qty)}</b></>}/></Modal>}
 {m?.type==='profile'&&<Modal title={m.p.name} close={()=>setModal(null)}><p>{m.p.role} in {m.p.area} with {m.p.exp} years of experience, helping small brands and creators look their best.</p><p className="my-2 font-bold">{m.p.skills}</p><div className="grid grid-cols-3 gap-2">{[...tints,...tints].map((t,i)=><div key={i} className={`h-20 rounded-xl bg-gradient-to-br ${t}`}/>)}</div><p className="my-3">“Clear communication and on-time delivery.” Sample review, {m.p.rate}/5</p><button className="btn w-full" disabled={!m.p.free} onClick={()=>setModal({type:'hire',p:m.p})}>Hire from {rupee(m.p.price)}</button></Modal>}
 {m?.type==='hire'&&<Modal title={'Hire '+m.p.name} close={()=>setModal(null)}><Form fields={[['d','Project date','date'],['b','Project brief']]} cta="Send request" done="Request saved. See it under Dashboard, Upcoming." onDone={v=>add({title:`${m.p.name}, ${m.p.role.toLowerCase()}`,info:`${v.b} on ${v.d}`,total:m.p.price})}/></Modal>}
 {m?.type==='join'&&<Modal title="Join Kalaakit" close={()=>setModal(null)}><Form fields={[['n','Full name'],['e','Email','email']]} cta="Join" done="Welcome to the demo!" onDone={v=>setName(v.n)}/></Modal>}
 {m?.type==='cancel'&&<Modal title="Cancel this booking?" close={()=>setModal(null)}><p className="mb-4">{m.b.title}</p><button className="btn w-full" onClick={()=>{setBooks(x=>x.filter(b=>b.id!==m.b.id));setModal(null)}}>Yes, cancel booking</button></Modal>}
 </MotionConfig>}
