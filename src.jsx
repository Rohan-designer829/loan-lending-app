import {flushSync} from 'react-dom'
import React,{useEffect,useState,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import screens from './screens.json'
import './style.css'

// The local SVG layers contain only design geometry, labels and transition data.
const cache=new Map()
function load(id){
 if(!cache.has(id))cache.set(id,fetch('/ui/'+id+'.svg').then(async response=>{
  if(!response.ok)throw Error('Screen unavailable')
  const doc=new DOMParser().parseFromString(await response.text(),'image/svg+xml')
  if(doc.querySelector('parsererror,script,foreignObject'))throw Error('Invalid screen')
  for(const node of doc.querySelectorAll('[data-go]')){
   const label=node.querySelector('[aria-label]')?.getAttribute('aria-label')
   node.setAttribute('aria-label',node.getAttribute('aria-label')||label||node.dataset.label)
  }
  const links={'RK':40,'Profile':40,'Home':76,'Apply for a loan':8,'Check eligibility':8,'Check credit score':20,'Track application':71,'Compare lenders':14,'Get support':41,'Compare offers':14,'Apply for another loan':8,'Credit score':20,'Cancel':76}
  for(const node of doc.querySelectorAll('[aria-label]')){
   const target=links[node.getAttribute('aria-label').trim()]
   if(!target||node.closest('[data-go]'))continue
   node.dataset.go=JSON.stringify([target,300,true])
   node.setAttribute('tabindex','0')
   node.setAttribute('role','button')
  }
  const seen={}
  for(const node of doc.querySelectorAll('[data-layer]')){
   const key=node.dataset.layer.replace(/[^a-zA-Z]/g,'')
   seen[key]=(seen[key]||0)+1
   node.style.viewTransitionName=key+seen[key]
  }
  return doc.documentElement.outerHTML
 }))
 return cache.get(id)
}
const initial=()=>screens[location.hash.slice(1)]?Number(location.hash.slice(1)):2
function App(){
 const [page,set]=useState({id:initial(),svg:''})
 const [menu,show]=useState(false)
 const [error,fail]=useState(false)
 const pending=useRef(0),start=useRef(null),panel=useRef(null)
 const {id,svg}=page
 const screen=screens[id]
 async function go([target,duration=250,smart=false],push=true){
  if(target===-1){
   if(history.state?.inside){history.back();return}
   target=76
  }
  const seq=++pending.current
  try{
   const html=await load(target)
   if(seq!==pending.current)return
   if(push&&target!==id)history.pushState({inside:true},'','#'+target)
   const update=()=>{
    flushSync(()=>{set({id:target,svg:html});show(false);fail(false)})
    window.scrollTo(0,0)
    document.title='BeeRupii · '+screens[target].name
   }
   if(!svg||!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){update();return}
   document.documentElement.style.setProperty('--duration',duration+'ms')
   document.documentElement.classList.toggle('fade',!smart)
   document.startViewTransition(update)
  }catch(e){console.error(e);fail(true)}
 }
 useEffect(()=>{
  const pop=()=>go([initial(),240,true],false)
  const key=e=>{
   if(e.key==='Escape'||e.key.toLowerCase()==='m')show(v=>!v)
  }
  go([id],false)
  window.addEventListener('popstate',pop)
  window.addEventListener('keydown',key)
  return ()=>{window.removeEventListener('popstate',pop);window.removeEventListener('keydown',key)}
 },[])
 useEffect(()=>{
  if(menu)panel.current.showModal()
  else panel.current.close()
  if(!svg||menu||!screen.AFTER_TIMEOUT)return
  const action=screen.AFTER_TIMEOUT
  const timer=setTimeout(()=>go(action),action[3])
  return ()=>clearTimeout(timer)
 },[page,menu])
 function activate(e){
  const action=e.target.closest('[data-go]')?.dataset.go
  if(action)go(JSON.parse(action))
 }
 return <>
 <main aria-label={screen.name} onContextMenu={e=>{e.preventDefault();show(true)}}
 onKeyDown={e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();activate(e)}}}
 onPointerDown={e=>{start.current=[e.clientX,e.clientY]}}
 onPointerUp={e=>{
  if(!start.current)return
  const dx=e.clientX-start.current[0],dy=e.clientY-start.current[1]
  if(screen.DRAG&&Math.hypot(dx,dy)>45)go(screen.DRAG)
  else if([18,3,4].includes(id)&&Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy))go([dx<0?({18:3,3:4,4:12})[id]:({18:18,3:18,4:3})[id],350,true])
 }} onClick={activate} dangerouslySetInnerHTML={{__html:svg}}/>
 {error&&<button onClick={()=>location.reload()}>Reload prototype</button>}
 <button className="picker" onClick={()=>show(true)}>Screens</button>
 <dialog ref={panel} onCancel={()=>show(false)}>
 <header>BeeRupii · Prototype<button onClick={()=>show(false)}>Close</button></header>
 {Object.entries(screens).sort((a,b)=>a[1].name.localeCompare(b[1].name)).map(([k,v])=>
 <button key={k} aria-current={+k===id} onClick={()=>go([+k])}>{v.name}{+k===76?' · Full':''}</button>)}
 </dialog></>
}
createRoot(document.getElementById('root')).render(<App/>)
