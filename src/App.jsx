import{useState,useEffect}from'react'
import{motion,AnimatePresence}from'framer-motion'
import{useInView}from'react-intersection-observer'
import{List,X,Star,WhatsappLogo,Phone,MapPin,Clock,Barbell,Lightning,PersonSimpleRun,Fire,InstagramLogo,Quotes,CaretLeft,CaretRight}from'@phosphor-icons/react'

const biz={name:'Just Gym Academia',phone:'(48) 3243-6625',whatsapp:'5548984012447',address:'R. São José, 307 - Centro, Biguaçu - SC',hours:'Seg-Sex: 5h30 às 0h | Sáb: 8h às 16h | Dom: 17h às 20h',rating:4.8,reviews:50,ig:'@justgymacademia',cnpj:'13.774.579/0001-91',
whatsappMsg:'Olá! Vi o site da Just Gym e gostaria de agendar uma aula experimental!'}
const servicos=['Musculação','Pilates','Ginástica','Dança','Artes Marciais','Funcional']
const revs=[{n:'Carlos S.',t:'Melhor academia de Biguaçu! Equipamentos novos, professores excelentes e ambiente motivador.',r:5},{n:'Mariana R.',t:'As aulas de funcional são incríveis! Equipe super atenciosa e horários flexíveis.',r:5},{n:'Lucas F.',t:'Treino lá há 2 anos. Infraestrutura top e preço justo. Recomendo!',r:5}]
const waUrl=`https://wa.me/${biz.whatsapp}?text=${encodeURIComponent(biz.whatsappMsg)}`

export default function App(){
const[sc,setSc]=useState(false);const[mo,setMo]=useState(false);const[cur,setCur]=useState(0)
useEffect(()=>{const h=()=>setSc(window.scrollY>40);window.addEventListener('scroll',h);return()=>window.removeEventListener('scroll',h)},[])
const nav=['Modalidades','Instagram','Depoimentos','Contato'];const ids=['mods','ig','deps','contato']
return(<>
<motion.header initial={{y:-100}} animate={{y:0}} transition={{duration:0.8,ease:[0.22,1,0.36,1]}}
style={{position:'fixed',top:0,left:0,right:0,zIndex:1000,padding:'0 clamp(1rem,4vw,3rem)',height:80,display:'flex',alignItems:'center',justifyContent:'space-between',background:sc?'rgba(250,250,250,0.95)':'rgba(250,250,250,0.7)',backdropFilter:'blur(16px)',borderBottom:sc?'1px solid var(--border)':'1px solid transparent',transition:'all 0.4s'}}>
<a href="#hero" style={{fontFamily:'var(--heading)',fontSize:28,color:'var(--primary)',letterSpacing:2}}>JUST GYM</a>
<nav style={{display:'flex',alignItems:'center',gap:'1.5rem'}}>
<div className="dn" style={{display:'flex',gap:'1.5rem'}}>{nav.map((l,i)=><a key={i} href={`#${ids[i]}`} style={{fontSize:13,letterSpacing:0.5,textTransform:'uppercase',color:'var(--text-light)',fontWeight:500}}>{l}</a>)}</div>
<a href={waUrl} target="_blank" rel="noopener noreferrer" style={{background:'var(--primary)',color:'#fff',padding:'10px 24px',borderRadius:100,fontSize:13,fontWeight:700,textTransform:'uppercase',display:'inline-flex',alignItems:'center',gap:6}}><WhatsappLogo size={16} weight="fill"/>Aula Grátis</a>
<button className="hm" onClick={()=>setMo(!mo)} style={{display:'none',color:'var(--text)'}}>{mo?<X size={28}/>:<List size={28}/>}</button>
</nav></motion.header>

<AnimatePresence>{mo&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,top:80,background:'rgba(250,250,250,0.98)',zIndex:999,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'2rem'}}>
{nav.map((l,i)=><a key={i} href={`#${ids[i]}`} onClick={()=>setMo(false)} style={{fontFamily:'var(--heading)',fontSize:36,color:'var(--text)'}}>{l}</a>)}
<a href={waUrl} target="_blank" rel="noopener noreferrer" style={{background:'var(--primary)',color:'#fff',padding:'14px 32px',borderRadius:100,fontSize:16,fontWeight:700,textTransform:'uppercase'}}>Aula Grátis</a>
</motion.div>}</AnimatePresence>

<section id="hero" style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden',background:'linear-gradient(160deg,#fafafa 0%,#fce4e6 40%,#f5a5a5 100%)',paddingTop:80}}>
<div style={{maxWidth:850,margin:'0 auto',padding:'2rem clamp(1.5rem,5vw,3rem)',textAlign:'center',position:'relative',zIndex:1}}>
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:0.3}} style={{display:'inline-flex',alignItems:'center',gap:8,background:'rgba(255,255,255,0.8)',padding:'8px 20px',borderRadius:100,marginBottom:'2rem',border:'1px solid var(--border)'}}>
{[...Array(5)].map((_,i)=><Star key={i} size={14} weight="fill" style={{color:'#f0c040'}}/>)}<span style={{fontSize:13,color:'var(--text-light)'}}>{biz.rating} — {biz.reviews} avaliações | 7K+ seguidores no IG</span></motion.div>
<motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}} style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--primary)',marginBottom:'1.5rem',fontWeight:700}}>Academia Completa</motion.p>
<motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:0.7,duration:1}} style={{fontFamily:'var(--heading)',fontSize:'clamp(3rem,8vw,6rem)',fontWeight:400,lineHeight:0.95,color:'var(--text)',marginBottom:'1.5rem',letterSpacing:3}}>
SUPERE<br/>SEUS <span style={{color:'var(--primary)'}}>LIMITES</span></motion.h1>
<motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2}} style={{fontSize:'clamp(1rem,2vw,1.1rem)',color:'var(--text-light)',maxWidth:500,margin:'0 auto 2.5rem',lineHeight:1.7}}>
6 modalidades, horários estendidos e equipe qualificada. A academia mais completa de Biguaçu.</motion.p>
<motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:1.5}} style={{display:'flex',gap:'1rem',justifyContent:'center',flexWrap:'wrap'}}>
<a href={waUrl} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:10,background:'var(--primary)',color:'#fff',padding:'16px 36px',borderRadius:100,fontSize:14,fontWeight:700,textTransform:'uppercase'}}><Lightning size={20} weight="fill"/>Agendar Aula Grátis</a>
<a href="#mods" style={{display:'inline-flex',border:'2px solid var(--primary)',color:'var(--primary)',padding:'16px 36px',borderRadius:100,fontSize:14,fontWeight:700,textTransform:'uppercase'}}>Ver Modalidades</a>
</motion.div></div></section>

<section id="mods" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)'}}>
<div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
<div style={{textAlign:'center',marginBottom:'clamp(2.5rem,5vw,4rem)'}}><p style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--primary)',marginBottom:'1rem',fontWeight:700}}>Modalidades</p>
<h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2.5rem,5vw,4rem)',letterSpacing:2}}>6 OPÇÕES</h2></div>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'1rem'}}>
{servicos.map((s,i)=>{const icons=[Barbell,PersonSimpleRun,Fire,PersonSimpleRun,Lightning,Barbell];const I=icons[i];return(
<motion.div key={i} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.08}}
style={{background:'var(--surface)',borderRadius:20,padding:'2rem 1.5rem',border:'1px solid var(--border)',textAlign:'center',transition:'transform 0.3s,border-color 0.3s'}}
onMouseOver={e=>{e.currentTarget.style.transform='translateY(-6px)';e.currentTarget.style.borderColor='var(--primary)'}} onMouseOut={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.borderColor='var(--border)'}}>
<I size={32} weight="duotone" style={{color:'var(--primary)',margin:'0 auto 0.75rem'}}/><h3 style={{fontFamily:'var(--heading)',fontSize:'1.1rem',letterSpacing:1}}>{s.toUpperCase()}</h3></motion.div>)})}
</div>
<div style={{textAlign:'center',marginTop:'2.5rem'}}><a href={waUrl} target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:8,background:'var(--primary)',color:'#fff',padding:'14px 32px',borderRadius:100,fontSize:13,fontWeight:700,textTransform:'uppercase'}}><WhatsappLogo size={16} weight="fill"/>Agendar Aula Grátis</a></div>
</div></section>

<section id="ig" style={{padding:'clamp(4rem,8vw,6rem) clamp(1.5rem,5vw,3rem)',background:'linear-gradient(180deg,#fce4e6,var(--bg))'}}>
<div style={{maxWidth:600,margin:'0 auto',textAlign:'center'}}>
<InstagramLogo size={48} weight="duotone" style={{color:'#e1306c',margin:'0 auto 1rem'}}/>
<h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',marginBottom:'1rem',letterSpacing:2}}>SIGA NO INSTAGRAM</h2>
<p style={{fontSize:'1rem',color:'var(--text-light)',marginBottom:'1.5rem'}}>+7.000 seguidores acompanhando treinos, dicas e motivação diária.</p>
<a href="https://www.instagram.com/justgymacademia/" target="_blank" rel="noopener noreferrer" style={{display:'inline-flex',alignItems:'center',gap:8,background:'linear-gradient(135deg,#e1306c,#c13584)',color:'#fff',padding:'14px 32px',borderRadius:100,fontSize:14,fontWeight:700,textTransform:'uppercase'}}><InstagramLogo size={18} weight="fill"/>{biz.ig}</a>
</div></section>

<section id="deps" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)'}}>
<div style={{maxWidth:700,margin:'0 auto',textAlign:'center'}}>
<p style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--primary)',marginBottom:'1rem',fontWeight:700}}>Depoimentos</p>
<h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',marginBottom:'2.5rem',letterSpacing:2}}>ALUNOS SATISFEITOS</h2>
<AnimatePresence mode="wait"><motion.div key={cur} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-40}} style={{background:'var(--surface)',borderRadius:24,padding:'clamp(2rem,4vw,3rem)',border:'1px solid var(--border)'}}>
<Quotes size={36} weight="fill" style={{color:'rgba(230,57,70,0.15)',marginBottom:'1rem'}}/><p style={{fontSize:'clamp(1.1rem,2.5vw,1.3rem)',fontStyle:'italic',lineHeight:1.7,marginBottom:'1.5rem'}}>"{revs[cur].t}"</p>
<div style={{display:'flex',gap:2,justifyContent:'center',marginBottom:'0.75rem'}}>{[...Array(5)].map((_,i)=><Star key={i} size={14} weight="fill" style={{color:'#f0c040'}}/>)}</div><p style={{fontWeight:700}}>{revs[cur].n}</p>
</motion.div></AnimatePresence>
<div style={{display:'flex',justifyContent:'center',gap:'1rem',marginTop:'1.5rem'}}>
<button onClick={()=>setCur(c=>(c-1+revs.length)%revs.length)} style={{width:44,height:44,borderRadius:'50%',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--surface)'}}><CaretLeft size={18} weight="bold"/></button>
<div style={{display:'flex',alignItems:'center',gap:8}}>{revs.map((_,i)=><button key={i} onClick={()=>setCur(i)} style={{width:cur===i?24:8,height:8,borderRadius:100,background:cur===i?'var(--primary)':'var(--border)',transition:'all 0.3s'}}/>)}</div>
<button onClick={()=>setCur(c=>(c+1)%revs.length)} style={{width:44,height:44,borderRadius:'50%',border:'1px solid var(--border)',display:'flex',alignItems:'center',justifyContent:'center',background:'var(--surface)'}}><CaretRight size={18} weight="bold"/></button>
</div></div></section>

<section id="contato" style={{padding:'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)',background:'linear-gradient(180deg,var(--bg),#fce4e6)'}}>
<div style={{maxWidth:'var(--max-w)',margin:'0 auto'}}>
<div style={{textAlign:'center',marginBottom:'2rem'}}><p style={{fontSize:12,letterSpacing:4,textTransform:'uppercase',color:'var(--primary)',marginBottom:'1rem',fontWeight:700}}>Contato</p><h2 style={{fontFamily:'var(--heading)',fontSize:'clamp(2rem,4vw,3rem)',letterSpacing:2}}>COMECE AGORA</h2></div>
<div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))',gap:'1.5rem'}}>
<a href={waUrl} target="_blank" rel="noopener noreferrer" style={{background:'linear-gradient(135deg,#25d366,#128c7e)',borderRadius:20,padding:'2rem',color:'#fff',display:'flex',flexDirection:'column',gap:'1rem',transition:'transform 0.3s'}} onMouseOver={e=>e.currentTarget.style.transform='translateY(-4px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}><WhatsappLogo size={36} weight="fill"/><h3 style={{fontSize:'1.2rem',fontWeight:700}}>WhatsApp</h3><p style={{fontSize:'0.9rem',opacity:0.9}}>Agende sua aula experimental gratuita</p></a>
<a href={`tel:${biz.phone.replace(/\D/g,'')}`} style={{background:'var(--surface)',borderRadius:20,padding:'2rem',border:'1px solid var(--border)',display:'flex',flexDirection:'column',gap:'1rem'}}><Phone size={36} weight="duotone" style={{color:'var(--primary)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>Telefone</h3><p style={{fontSize:'1rem',color:'var(--primary)',fontWeight:600}}>{biz.phone}</p></a>
<div style={{background:'var(--surface)',borderRadius:20,padding:'2rem',border:'1px solid var(--border)',display:'flex',flexDirection:'column',gap:'1rem'}}><MapPin size={36} weight="duotone" style={{color:'var(--primary)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>Localização</h3><p style={{fontSize:'0.85rem',color:'var(--text-light)',lineHeight:1.6}}>{biz.address}</p></div>
<div style={{background:'var(--surface)',borderRadius:20,padding:'2rem',border:'1px solid var(--border)',display:'flex',flexDirection:'column',gap:'1rem'}}><Clock size={36} weight="duotone" style={{color:'var(--primary)'}}/><h3 style={{fontSize:'1.1rem',fontWeight:600}}>Horário</h3><p style={{fontSize:'0.85rem',color:'var(--text-light)',lineHeight:1.6}}>{biz.hours}</p></div>
</div></div></section>

<footer style={{background:'#1a1a1a',color:'#fff',padding:'clamp(3rem,6vw,4rem) clamp(1.5rem,5vw,3rem) 2rem'}}>
<div style={{maxWidth:'var(--max-w)',margin:'0 auto',display:'flex',flexWrap:'wrap',justifyContent:'space-between',alignItems:'center',gap:'1rem'}}>
<div><p style={{fontFamily:'var(--heading)',fontSize:24,letterSpacing:2}}>JUST GYM</p><p style={{fontSize:11,opacity:0.5}}>CNPJ: {biz.cnpj}</p></div>
<div style={{display:'flex',gap:'0.75rem'}}><a href={waUrl} target="_blank" rel="noopener noreferrer" style={{width:40,height:40,borderRadius:'50%',border:'1px solid rgba(255,255,255,0.2)',display:'flex',alignItems:'center',justifyContent:'center',color:'rgba(255,255,255,0.7)'}}><WhatsappLogo size={20}/></a>
<a href="https://www.instagram.com/justgymacademia/" target="_blank" rel="noopener noreferrer" style={{width:40,height:40,borderRadius:'50%',border:'1px solid rgba(255,255,255,0.2)',display:'flex',alignItems:'center',justifyContent:'center',color:'rgba(255,255,255,0.7)'}}><InstagramLogo size={20}/></a></div>
<p style={{fontSize:'0.75rem',opacity:0.4}}>© {new Date().getFullYear()} Just Gym Academia. Biguaçu - SC.</p>
</div></footer>

<motion.a href={waUrl} target="_blank" rel="noopener noreferrer" initial={{scale:0}} animate={{scale:1}} transition={{delay:2,type:'spring'}}
style={{position:'fixed',bottom:24,right:24,zIndex:900,width:60,height:60,borderRadius:'50%',background:'linear-gradient(135deg,#25d366,#128c7e)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',boxShadow:'0 4px 20px rgba(37,211,102,0.4)'}}>
<WhatsappLogo size={32} weight="fill"/></motion.a>
<style>{`@media(max-width:900px){.dn{display:none!important}.hm{display:block!important}}`}</style>
</>)}
