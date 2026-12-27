(() => {
  'use strict'
  const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)]
  const main=$('main'),screen=$('#winter'),g=screen.getContext('2d'),guide=$('dialog')
  const pad=$('.tilt'), undo=$('#undo'),next=$('#advance'),audio=$('#audio'),hint=$('#hint')
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const {tables,directions,roll,solution,start}=Tilt
  const {p,geometry,background,flakes,headline,drawBoard,duration,travel}=Christmas
  const under=document.createElement('canvas')
  let boardIndex=0, state=start(tables[0]), history=[], active=null, helpDir='', hoverDir=''
  let trigger=null, sound, layout, w=0,h=0,lastTime=0
  const commands={arrowleft:'left',a:'left',arrowup:'up',w:'up',arrowdown:'down',s:'down',arrowright:'right',d:'right'}
  const number=n=>String(n).padStart(2,'0')
  const lastTable=()=>boardIndex===tables.length-1

  // All sound is generated from short noise bursts and a damped impact.
  function noise(mode){
    if(audio.getAttribute('aria-pressed')!=='true'||!window.AudioContext)return
    sound??=new AudioContext()
    if(sound.state==='suspended')sound.resume().catch(()=>{})
    const [length,pitch,loudness]={
      roll:[.32,1270,.11],snow:[.18,3200,.17],steam:[.34,5600,.09],tap:[.094,660,.18],win:[.58,2800,.22]
    }[mode]
    const data=sound.createBuffer(1,Math.ceil(length*sound.sampleRate),sound.sampleRate)
    const signal=data.getChannelData(0)
    for(let i=0;i<signal.length;i++){
      const t=i/sound.sampleRate
      const strike=Math.sin(t*2*Math.PI*169)*Math.exp(-44*t)
      const grain=(Math.random()*2-1)*Math.min(t*270,1)*Math.exp(-4*t/length)
      signal[i]=grain*(.75+.25*Math.cos(140*t))+strike*.3
    }
    const source=sound.createBufferSource(),filter=sound.createBiquadFilter(),amp=sound.createGain()
    source.buffer=data;filter.type='lowpass';filter.frequency.value=pitch;amp.gain.value=loudness
    source.connect(filter).connect(amp).connect(sound.destination);source.start()
  }
  function resize(){
    w=screen.clientWidth;h=screen.clientHeight
    const ratio=Math.min(devicePixelRatio||1,2.25,2600/Math.max(w,h))
    under.width=screen.width=Math.round(w*ratio)
    under.height=screen.height=Math.round(h*ratio)
    layout=geometry(w,h)
    const ink=under.getContext('2d')
    ink.setTransform(screen.width/w,0,0,screen.height/h,0,0)
    background(ink,w,h)
    g.setTransform(screen.width/w,0,0,screen.height/h,0,0)
    paint(performance.now())
  }
  function paint(now){
    const t=reduced.matches?0:now/1000
    const {x,y,s,tx,ty,tw}=layout
    g.drawImage(under,0,0,w,h)
    Christmas.village(g,w,h,boardIndex+Number(state.done))
    flakes(g,w,h,t)
    headline(g,tx,ty,tw)
    let obj={state,pose:{}}
    if(active){
      const fraction=(now-active.from)/(duration(active.path)*1000)
      if(fraction>=1||reduced.matches){
        const fresh=active.end
        active=null
        if(fresh.done)noise('win')
        else if(fresh.size!==state.size)noise(fresh.size>state.size?'snow':'steam')
        state=fresh;obj.state=fresh
        update()
      }else obj=travel(state,active.path,fraction)
    }else if(!state.done&&(hoverDir||helpDir)){
      obj.pose.markers=roll(state,hoverDir||helpDir).path.map(a=>a.pos)
    }
    g.save();g.translate(x,y);g.scale(s,s)
    drawBoard(g,t,obj.state,obj.pose);g.restore()
  }
  function animate(now){
    if(active||(!reduced.matches&&now-lastTime>38)){
      paint(now);lastTime=now
    }
    requestAnimationFrame(animate)
  }
  function update(copy=''){
    const {table,turns,size,done}=state
    const exhausted=!done&&!solution(state)
    main.dataset.mode=done?'won':'ready'
    main.dataset.board=String(boardIndex+1)
    $('#stage').textContent=done?(lastTable()?'Merry Christmas!':'Snowman ready!'):number(boardIndex+1)+' · '+table.name
    $('#size').textContent=done?'Table '+(boardIndex+1)+' of 6':'Snowball '+size+' / '+table.goal
    $('#moves').textContent=turns+(turns===1?' roll':' rolls')
    pad.hidden=hint.hidden=done
    next.hidden=!done
    next.textContent=lastTable()?'Play again':'Next table'
    undo.disabled=!history.length
    let cue=boardIndex>=3?'Steam melts one layer':'Gather snow, then cross ★'
    if(size===table.goal)cue='Roll onto the gold star'
    if(size>table.goal)cue='Find steam to melt a layer'
    if(exhausted)cue='No route left. Undo a roll.'
    if(done)cue=lastTable()?'Six snowmen light the village.':'Exactly '+size+' layers.'
    $('#cue').textContent=copy||cue
    screen.setAttribute('aria-label',table.name+'. Snowball at row '+(Math.floor(state.pos/5)+1)+', column '+(state.pos%5+1)+'. '+cue)
    for(const b of all('[data-dir]'))b.classList.toggle('suggested',helpDir===b.dataset.dir)
  }
  function openTable(i){
    active=null;boardIndex=i;state=start(tables[i]);history=[]
    helpDir=hoverDir=''
    update();paint(performance.now())
  }
  function reverse(){
    if(!history.length)return
    active=null;state=history.pop();helpDir=hoverDir=''
    noise('tap');update();paint(performance.now())
  }
  function move(dir){
    if(guide.open||active||state.done)return
    const {state:end,path}=roll(state,dir)
    helpDir=''
    if(!path.length){noise('tap');update('Blocked. Try another way.');return}
    history.push(state)
    active={path,end,from:performance.now()}
    main.dataset.mode='rolling'
    noise('roll');paint(active.from)
  }
  function suggest(){
    if(state.done||active)return
    const route=solution(state)
    if(!route){update('Undo or restart this table.');return}
    helpDir=route[0];hoverDir=''
    const command=directions[helpDir]
    update('Tilt '+command.arrow+' with '+command.key+' · '+route.length+' to go')
    paint(performance.now())
  }
  for(const button of all('[data-dir]')){
    button.onclick=()=>move(button.dataset.dir)
    button.onpointerenter=e=>{
      if(e.pointerType==='touch')return
      hoverDir=button.dataset.dir
      paint(performance.now())
    }
    button.onpointerleave=()=>{hoverDir='';paint(performance.now())}
  }
  undo.onclick=reverse
  hint.onclick=suggest
  next.onclick=()=>{noise('tap');openTable((boardIndex+1)%tables.length)}
  $('#restart').onclick=()=>{noise('tap');openTable(boardIndex)}
  $('#guide').onclick=()=>guide.showModal()
  $('#return').onclick=()=>guide.close()
  audio.onclick=()=>{
    audio.setAttribute('aria-pressed',String(audio.getAttribute('aria-pressed')==='false'))
    noise('tap')
  }
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||guide.open||e.repeat)return
    const key=e.key.toLowerCase()
    if(key==='z')reverse()
    else if(key==='r')openTable(boardIndex)
    else if(key==='h')suggest()
    else if(Object.hasOwn(commands,key)){e.preventDefault();move(commands[key])}
  })
  screen.onpointerdown=e=>{
    if(trigger||active)return
    screen.setPointerCapture(e.pointerId)
    trigger=[e.clientX,e.clientY,e.pointerId]
  }
  screen.onpointerup=e=>{
    if(!trigger||e.pointerId!==trigger[2])return
    const [x,y]=trigger
    trigger=null
    let dx=e.clientX-x,dy=e.clientY-y
    if(Math.hypot(dx,dy)<15){
      const [bx,by]=p(state.pos)
      dx=x-layout.x-bx*layout.s;dy=y-layout.y-by*layout.s
    }
    if(Math.hypot(dx,dy)<10)return
    move(dx<0?(dy<0?'left':'down'):(dy<0?'up':'right'))
  }
  screen.onpointercancel=()=>{trigger=null}
  window.addEventListener('resize',resize)
  document.fonts.load('96px Slab').then(resize,resize)
  update();resize();requestAnimationFrame(animate)
})()
