(() => {
  'use strict'
  const directions={
    up:{dx:0,dy:-1,arrow:'↗',key:'W'},right:{dx:1,dy:0,arrow:'↘',key:'D'},
    down:{dx:0,dy:1,arrow:'↙',key:'S'},left:{dx:-1,dy:0,arrow:'↖',key:'A'}
  }
  function board(name,goal,rows){
    const cells=rows.join('')
    const single=c=>cells.indexOf(c)===cells.lastIndexOf(c)&&cells.includes(c)
    if(rows.length!==5||rows.some(r=>r.length!==5)||!single('@')||!single('o'))throw Error('Bad table')
    return {name,goal,cells,start:cells.indexOf('@'),finish:cells.indexOf('o')}
  }
  const tables=[
    board('First flurry',3,['T.*T.','....*','..@..','T...o','.G*..']),
    board('Gift wrap',3,['T....','GG...','T.@.*','...T.','..*.o']),
    board('Snow drift',4,['...T.','.....','*.@..','GT.T.','G*.o*']),
    board('Hot cocoa',3,['.T..G','.o*..','..@**','....T','~.TG.']),
    board('Holly lane',4,['T..**','*....','G*@.G','.~.T*','T...o']),
    board('Starry eve',5,['**.o.','.*~..','..@T*','.G*.G','TT.*.'])
  ]
  const start=table=>({table,pos:table.start,size:1,used:0,turns:0,done:false})
  const spot=(s,p)=>(s.used & 2**p)?'.':s.table.cells[p]
  function roll(from,direction){
    if(from.done||!Object.hasOwn(directions,direction))return {state:from,path:[]}
    const {dx,dy}=directions[direction]
    const path=[]
    let s=from
    while(!s.done){
      const x=s.pos%5+dx,y=Math.floor(s.pos/5)+dy
      if(x<0||x>4||y<0||y>4) break
      const pos=x+5*y
      const cell=spot(s,pos)
      if(cell==='T'||cell==='G') break
      const size=Math.max(1,s.size+(cell==='*'?1:cell==='~'?-1:0))
      const used=s.used|(cell==='*'?2**pos:0)
      const done=cell==='o'&&size===s.table.goal
      s={...s,pos,size,used,done,turns:from.turns+1}
      path.push(s)
    }
    return {state:s,path}
  }
  function solution(origin){
    const seen=new Set()
    const queue=[{state:origin,route:[]}]
    for(let i=0;i<queue.length;i++){
      const {state,route}=queue[i]
      if(state.done)return route
      const key=state.pos+'-'+state.size+'-'+state.used
      if(seen.has(key))continue
      seen.add(key)
      for(const dir of Object.keys(directions)){
        const next=roll(state,dir).state
        if(next!==state)queue.push({state:next,route:[...route,dir]})
      }
    }
    return null
  }
  globalThis.Tilt={directions,board,tables,start,spot,roll,solution}
})()
