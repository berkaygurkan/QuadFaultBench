'use strict'
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const box=$('#comparison'), video=$('video'), seek=$('input'), metric=$('#metric'), picker=$('#picker')
const keys=['omega_xy','power_w','step_hz','contact','vx','wz']
const units=['rad/s','W','steps/s','','m/s','rad/s']
const notes=['Roll & pitch angular speed · 0.5 s mean','Positive joint power · 0.5 s mean','Lift-offs per leg · 2 s window','FL · FR · RL · RR · filled = contact','Forward velocity','Yaw rate']
const clips={},names=['Healthy','Blind','Fault mask','Latent context']
const second=$('#second')
for(const opt of metric.options)second.add(new Option(opt.text,opt.index))
const labels=['Sway','Power','Steps','Feet','Speed','Yaw']
let tracks=[],custom=false
let run,focusIndex=-1,raf,previous=-1,open=true
const panes=names.map((name,i)=>{
 const pane=document.createElement('button')
 pane.className='pane'
 pane.setAttribute('aria-label','Enlarge M'+i+' '+name)
 pane.innerHTML='<span class="tag"><b>M'+i+'</b>'+name+'<i>↗</i></span><span class="hud"></span>'
 pane.onclick=()=>focusPane(focusIndex===i?-1:i)
 $('#panes').append(pane)
 return pane
})
function focusPane(i){
 focusIndex=i
 box.classList.toggle('solo',i>=0)
 // Keep the transform origin fixed so reversing a zoom retraces the same path.
 video.style.transform=i<0?'translate(0%,0%) scale(1)':
  'translate('+(i%2?-50:50)+'%,'+(i>1?-50:50)+'%) scale(2)'
 panes.forEach((p,j)=>{
  p.hidden=i>=0&&j!==i
  p.querySelector('i').textContent=i===j?'↙':'↗'
  p.setAttribute('aria-label',i===j?'Show all policies':'Enlarge M'+j+' '+names[j])
 })
}
function menu(on){
 if(on){video.pause();if(!open)toggleDeck()}
 picker.hidden=!on
 $('.toolbar').inert=$('#deck').inert=on
 if(on)picker.scrollTop=0
 $('#browse').setAttribute('aria-expanded',on)
 if(on)$('#picker button').focus()
 else $('#browse').focus({preventScroll:true})
}
$('#browse').onclick=()=>menu(picker.hidden)
$('#picker button').onclick=()=>menu(false)
const firstClip = 'E'
for(const group of catalog.scenarios)for(const variant of group.variants){
 const c=clips[variant.id]={...group,...variant}
 c.label=c.label.replace('No sensing','No contact or velocity').replace(/^X[123] · /,'')
 const extra={X1:'Thigh lock and fall',X2:'Step rhythm under hip lock',X3:'High power under torque loss'}
 c.title=extra[c.id]||(c.key==='A'?'Zero Torque Retention · '+c.label:c.id+' · '+c.label)
 if(c.key==='X')c.limit='Selected to illustrate one response. This clip does not establish its frequency.'
 const detail=c.key==='A'?'Fault-free · '+c.cmd:c.training+' · '+c.fault.split(' (')[0]
 const b=document.createElement('button')
 b.dataset.id=c.id
 b.innerHTML='<div class="thumb"><img alt="" src="assets/poster/'+c.id+'.jpg"></div><span>'+c.title+'</span><small>'+detail+'</small>'
 b.onclick=()=>{menu(false);load(c.id)}
 if(c.id===firstClip)$('#clips').prepend(b)
 else $('#clips').append(b)
}
function load(id){
 video.pause();focusPane(-1)
 run=runs[id]
 const c=clips[id]
 $('#error').hidden=true
 $('#browse span').textContent=c.title
 $('#joint').textContent=run.onset_s==null?'Fault-free':c.training+' / '+c.fault.split(' (')[0]
 $('#limit').textContent='Illustrative episode · '+(run.onset_s==null?'No fault · M1–M3 trained under Zero Torque':$('#joint').textContent)+' · '+c.code.split(' · ')[1]+' · '+(c.sensing.startsWith('None')?'Foot contact and base velocity withheld':'Full observations')+' · Command '+c.cmd+' (m/s, rad/s). '+c.limit+' Clip time excludes the first second.'
 $('#fault').textContent=run.onset_s==null?'↺ Restart':'↺ Fault '+run.onset_s.toFixed(2)+' s'
 $('#fault').title=run.onset_s==null?'Replay from start':'Replay from one second before onset'
 $('.track i').hidden=run.onset_s==null
 $('.track i').style.left=100*run.onset_s/19+'%'
 all('#clips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))
 video.poster='assets/poster/'+id+'.jpg'
 video.src='assets/video/'+id+'.mp4'
 video.defaultPlaybackRate=video.playbackRate=parseFloat($('#speed').value)
 if(!custom)metric.selectedIndex=['sway','power','step','contact'].indexOf(c.charts[0])
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)video.animate([{opacity:.45},{opacity:1}],{duration:220})
 graph()
}
function graph(){
 const selected=[metric.selectedIndex]
 if(second.value!=='')selected.push(Number(second.value))
 for(const o of second.options)o.disabled=o.value===String(selected[0])
 for(const o of metric.options)o.disabled=o.index===selected[1]
 box.classList.toggle('dual',selected.length===2)
 second.options[0].text=second.value===''?'+ Add metric':'Remove second'
 $('#info').textContent=selected.map(m=>notes[m]).join('  /  ')+' · 10 Hz'
 panes.forEach(p=>p.querySelector('.hud').replaceChildren())
 tracks=selected.map(m=>{
  const rows=Object.values(run.methods).map(x=>x[keys[m]])
  const min=m===3?0:Math.min(0,...rows.flat()),max=m===3?1:Math.max(.001,...rows.flat())
  return panes.map((p,i)=>{
   const a=rows[i],line=document.createElement('span')
   line.className='readingRow'
   line.innerHTML='<span>'+labels[m]+'</span><svg viewBox="0 0 190 34" preserveAspectRatio="none"></svg><output></output>'
   let path=''
   if(m===3){
    for(let j=0;j<4;j++)path+='<path stroke-width="5" d="'+a.map((v,k)=>v[j]==='1'?'M'+k+' '+(4+j*8)+'h1':'').join('')+'"/>'
   }else path='<polyline fill="none" stroke-width="1.5" points="'+a.map((v,k)=>k+','+(32-30*(v-min)/(max-min))).join(' ')+'"/>'
   line.querySelector('svg').innerHTML=path+(run.onset_s==null?'':'<path stroke="var(--fault)" stroke-dasharray="3 2" d="M'+run.onset_s*10+' 0V34"/>')+'<path class="now" d="M0 0V34" stroke-width="2"/>'
   p.querySelector('.hud').append(line)
   return {m,a,cursor:line.querySelector('.now'),out:line.querySelector('output')}
  })
 })
 previous=-1;render()
}
function render(){
 const t=video.currentTime,idx=Math.floor(t*10),start=run.onset_s
 $('time').textContent=t.toFixed(2)+' s';seek.value=t
 seek.style.setProperty('--progress',100*t/19+'%')
 $('#state').textContent=start==null?'No fault':t>=start?'Fault active · +'+(t-start).toFixed(2)+' s':'Pre-fault'
 $('#state').classList.toggle('active',start!=null&&t>=start)
 if(box.classList.contains('clean'))return
 panes.forEach((p,i)=>{
  const fall=run.methods['M'+i].fall_s,fallen=fall!=null&&t>=fall
  const update=previous!==idx||fallen!==p.classList.contains('fell')
  p.classList.toggle('fell',fallen)
  for(const track of tracks){
   const {m,a,cursor,out}=track[i]
   cursor.setAttribute('transform','translate('+t*10+' 0)')
   if(!update)continue
   const value=a[Math.min(idx,a.length-1)]
   out.textContent=fallen?'Fell +'+(fall-start).toFixed(2)+' s':m===3?[...value].map(v=>v==='1'?'●':'○').join(' '):value.toFixed(2)+' '+units[m]
  }
 })
 previous=idx
}
function hud(on){
 box.classList.toggle('clean',!on);$('#hud').setAttribute('aria-pressed',on)
 $('#info').hidden=!on;previous=-1;render()
}
$('#hud').onclick=()=>hud(box.classList.contains('clean'))
metric.onchange=second.onchange=()=>{custom=true;graph();hud(true)}
$('#speed').onchange=()=>video.playbackRate=parseFloat($('#speed').value)
function play(){video.play().catch(e=>{if(e.name!=='AbortError')$('#error').hidden=false})}
$('#play').onclick=()=>video.paused?play():video.pause()
$('#fault').onclick=()=>{video.currentTime=Math.max(0,run.onset_s-1);play()}
seek.oninput=()=>{video.currentTime=Number(seek.value);render()}
video.onerror=()=>$('#error').hidden=false
video.onseeked=video.onloadedmetadata=render
function loop(){render();if(!video.paused)raf=requestAnimationFrame(loop)}
video.onplay=video.onpause=()=>{
 cancelAnimationFrame(raf)
 $('#play').setAttribute('aria-label',video.paused?'Play':'Pause')
 $('#play path').setAttribute('d',video.paused?'M5 3L17 10L5 17Z':'M4 3H8V17H4ZM12 3H16V17H12Z')
 loop()
}
function toggleDeck(){
 open=!open
 if(!open){video.pause();leaveFull()}
 box.classList.toggle('closed',!open)
 $('#deck').hidden=$('#limit').hidden=!open
 $('#collapse').textContent=open?'×':'Open replay'
 $('#collapse').setAttribute('aria-expanded',open)
 $('#collapse').title=open?'Close replay':'Open replay'
 $('#collapse').setAttribute('aria-label',$('#collapse').title)
}
$('#collapse').onclick=toggleDeck
function leaveFull(){if(document.fullscreenElement)document.exitFullscreen();box.classList.remove('wide')}
$('#expand').onclick=async()=>{
 if(document.fullscreenElement||box.classList.contains('wide'))return leaveFull()
 try{await box.requestFullscreen()}catch{box.classList.add('wide')}
}
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||$('dialog').open)return
 if(!picker.hidden)menu(false)
 else if(box.classList.contains('wide'))leaveFull()
 else if(focusIndex>=0)focusPane(-1)
})
load(firstClip)
const modal=$('dialog')
const sizes={"fig5": [2600, 1564], "fig4": [2600, 1130], "fig1": [2600, 1064], "fig3": [2600, 1524], "fig2": [2600, 1587], "table4": [2670, 1375], "table1": [2670, 1070], "table2": [2670, 1035], "table3": [1325, 855]}
function figure(parent,file,title,caption){
 const [w,h]=sizes[file]
 const version = file==='fig2' || file==='table2' ? '?v=rev024' : ''
 const f=document.createElement('div')
 f.innerHTML='<button class="picture" aria-label="Enlarge '+title+'"><img width="'+w+'" height="'+h+'" loading="lazy"  alt="'+title+'" src="assets/'+file+'.png'+version+'"></button><p class="note"><b>'+title+'</b> '+caption+'</p>'
 f.querySelector('button').onclick=()=>{
  $('dialog strong').textContent=title
  $('dialog img').src=f.querySelector('img').src
  $('dialog img').alt=title
  $('dialog img').classList.remove('native')
  modal.showModal()
 }
 parent.append(f)
}
$('dialog button').onclick=()=>modal.close()
$('dialog img').onclick=e=>e.target.classList.toggle('native')
figure($('#architecture'),'fig1','Figure 1 · Policy inputs','The students estimate privileged inputs using ordinary observation history.')
function source(parent,n,title){
 const det=document.createElement('details')
 det.innerHTML='<summary>Table '+n+' · '+title+'</summary>'
 figure(det,'table'+n,title,'Select the image to enlarge.')
 $(parent).append(det)
}
source('#protocol',1,'Related locomotion studies')
source('#protocol',2,'Reward and fixed settings')
source('#protocol',3,'Training curriculum')
source('#source',4,'Original teacher and student comparisons')
const findings=[
 ['Survival and tracking','Panels a and e use two axis breaks to show survival near 100%. The dashed line marks 100%. Tracking errors use logarithmic scales. Dots show individual seeds, hollow symbols show means and whiskers show nominal 95% intervals, which can extend above 100%.'],
 ['Joint sensitivity','The yaw-rate advantage under Zero Torque was largest for hip faults.'],
 ['Mechanical cost','M0 often fell early. Its shorter trajectories make low mechanical power difficult to interpret.'],
 ['Gait adaptation','The blind policy took faster steps with shorter stance than the oracles. Shorter stance was already present before onset.']]
findings.forEach(([title,caption],i)=>{
 const det=document.createElement('details')
 det.innerHTML='<summary>Figure '+(i+2)+' · '+title+'</summary>'
 det.open=i===0
 figure(det,'fig'+(i+2),title,caption)
 if(i===3){
  const b=document.createElement('button')
  b.className='replay';b.textContent='Replay Figure 5 · Locked rear-left hip ↑'
  b.onclick=()=>{if(!open)toggleDeck();menu(false);load('E');$('#demos').scrollIntoView();$('#fault').click()}
  det.append(b)
 }
 $('#figures').append(det)
})
function students(){
 const start=$('#physics').selectedIndex*8+$('#obs').selectedIndex*2
 $('#students tbody').innerHTML=['Survival (%)','Forward RMSE (m/s)','Lateral RMSE (m/s)','Yaw-rate RMSE (rad/s)','Positive power (W)','Cost of transport'].map((label,i)=>'<tr><th scope="row">'+label+'</th><td>'+pairs[start][i].join(' → ')+'</td><td>'+pairs[start+1][i].join(' → ')+'</td></tr>').join('')
}
$('#physics').onchange=$('#obs').onchange=students
students()
