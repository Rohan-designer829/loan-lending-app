import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Leaf,ArrowRight,ArrowLeft,Check} from 'lucide-react'
import {quote} from './loan.mjs'
import './style.css'
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:Number.isInteger(n)?0:2})
function App(){
 const [step,go]=useState(0),[amount,setAmount]=useState(8000),[months,setMonths]=useState(12)
 const {payment,total,interest}=quote(amount,months)
 return <main>
 <header><Leaf/> Fern <small>Demo</small></header>
 <section key={step}>
 {step===2?<><div className="tick"><Check size={48}/></div><h1>Demo complete</h1><p>Your plan was for {money(amount)} over {months} months. No application was sent.</p></>:<>
 {step===1&&<button onClick={()=>go(0)}><ArrowLeft size={16}/> Edit plan</button>}
 <h1>{step?'Review your plan':'Plan your loan'}</h1>
 <article><span>Monthly payment</span><strong key={payment}>{money(payment)}</strong>for {months} months</article>
 {!step&&<><label htmlFor="amount">Loan amount <b>{money(amount)}</b></label>
 <input id="amount" type="range" min="1000" max="20000" step="500" value={amount} onChange={e=>setAmount(+e.target.value)}/>
 <div className="bounds">$1,000<span>$20,000</span></div>
 <h3>Repayment period</h3><nav>{[6,12,18,24].map(n=><button key={n} aria-pressed={months===n} onClick={()=>setMonths(n)}>{n} mo</button>)}</nav></>}
 {step===1&&<div>Loan amount<b>{money(amount)}</b></div>}
 <div>Fixed APR<b>12%</b></div><div>Total interest<b>{money(interest)}</b></div><div>Total repayment<b>{money(total)}</b></div>
 </>}
 <button className="next" onClick={()=>go((step+1)%3)}>{['Review plan','Finish demo','Back to calculator'][step]}<ArrowRight size={19}/></button>
 </section></main>
}
createRoot(document.querySelector('#root')).render(<App/>)
