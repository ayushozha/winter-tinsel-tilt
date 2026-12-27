(() => {
  'use strict'
  const tau=Math.PI*2,mix=(a,b,u)=>a+(b-a)*u
  const p=(i)=>[(i%5-Math.floor(i/5))*90,(i%5+Math.floor(i/5)-4)*63]
  const order=Array.from({length:25},(_,i)=>i).sort((a,b)=>p(a)[1]-p(b)[1])
  const white='#fff0c1',gold='#ffca23',navy='#092f4e'
  function poly(g,c,...xy){
    g.fillStyle=c;g.beginPath();g.moveTo(xy[0],xy[1])
    for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1])
    g.closePath();g.fill()
  }
  function line(g,color,size,...xy){
    g.strokeStyle=color;g.lineWidth=size;g.beginPath();g.moveTo(xy[0],xy[1])
    for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1])
    g.stroke()
  }
  function oval(g,c,x,y,r,v=r){
    g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,v,0,0,tau);g.fill()
  }
  function star(g,x,y,r,fill=gold){
    let xy=[]
    for(let i=0;i<10;i++){
      const u=tau*i/10,radius=r*(i%2?.48:1)
      xy.push(x+radius*Math.sin(u),y-radius*Math.cos(u))
    }
    poly(g,fill,...xy)
    for(let i=0;i<10;i+=4)poly(g,'#fff5aa95',x,y,...xy.slice(i,i+4))
    for(let i=10;i<20;i+=4)poly(g,'#ad4b1c4d',x,y,...xy.slice(i,i+4))
  }
  function glow(g,x,y,r,color){
    const c=g.createRadialGradient(x,y,1,x,y,r)
    c.addColorStop(0,color);c.addColorStop(1,'#ffc34400')
    oval(g,c,x,y,r)
  }
  function tree(g,x,y,scale,shade,accent){
    g.save();g.translate(x,y);g.scale(scale,scale)
    for(let i=0;i<3;i++){
      const w=44-i*9,h=55+i*34,b=-i*27
      poly(g,shade,0,-h,-w,b,0,b-9)
      poly(g,accent,0,-h,w,b,0,b-9)
    }
    g.restore()
  }
  function background(g,w,h){
    const u=Math.max(w/1550,h/1000)
    const c=g.createLinearGradient(0,0,0,h)
    c.addColorStop(0,'#061b3c');c.addColorStop(.61,'#072846');c.addColorStop(1,'#06497b')
    g.fillStyle=c;g.fillRect(0,0,w,h)
    for(let i=0;i<18;i++){
      const x=w*(i*.618%1),y=h*(.75+.08*Math.sin(i*2))
      const r=(140+i%3*66)*u
      poly(g,'#163962',x-r,h,x,y,x+r,h)
      poly(g,'#3b6294',x,y,x+r,h,x+.57*r,h)
      poly(g,'#7a9ec0',x-.36*r,y+(h-y)*.36,x,y,x+.43*r,y+(h-y)*.43,x+.065*r,y+.063*h)
    }
    for(let i=0;i<33;i++){
      tree(g,w*i/32,h*.966,u*(.72+(Math.sin(i*4)+1)*.52),'#06243c','#0a3455')
    }
    for(let s=0;s<2;s++){
      g.save();if(s){g.translate(w,0);g.scale(-1,1)}
      tree(g,w*.016,h*.70,u*4.5,'#052c35','#063f44')
      tree(g,w*.054,h*.77,u*2.25,'#063746','#0a4b4d')
      poly(g,s?'#5b80ab':'#96aed4',0,.83*h,.65*w,h,0,h)
      poly(g,s?'#89add4':'#adcbea',0,.83*h,.20*w,.92*h,.42*w,.95*h,.57*w,h,0,h)
      for(let i=0;i<6;i++)tree(g,w*(.5+.105*i),h*(1-.08*(i/6)),u*(.52+i*.1),'#023242','#034454')
      g.restore()
    }
    for(let s=0;s<2;s++){
      g.save();if(s){g.translate(w,0);g.scale(-1,1)}
      const bulb=Math.min(w/1180,h/1000),span=Math.min(w*.46,h*.63)
      const wire=x=>(.026*h+Math.sin(x*8+.52)*.022*h-x*.052*h)*(w/h<1.04?.54:1)
      for(let i=0;i<80;i++)line(g,'#a77729',4*u,i/80*span,wire(i/80),(i+1)/80*span,wire((i+1)/80))
      for(let i=0;i<12;i++){
        const x=(i+.4)/12*span,y=wire(x/span)+h*.015
        line(g,'#d3a236',3*u,x,wire(x/span),x,y)
        glow(g,x,y,38*bulb,'#ffc334ba');oval(g,'#ffe155',x,y,bulb*10.5);oval(g,'#fffbce',x,y,bulb*8.4)
      }
      g.restore()
    }
  }
  function village(g,w,h,lit){
    const phone=w/h<1.04
    const size=Math.min(w/1050,h/650)*(phone?.81:1)
    const xs=phone?[.046,.126,.205,.795,.874,.954]:[.337,.418,.493,.738,.81,.898]
    for(const [i,x] of xs.entries()){
      const y=phone?.957:.927+.045*Math.cos((x-.5)*6)
      g.save();g.translate(w*x,h*y);g.scale(size,size)
      oval(g,'#d5e5fa',0,6,41,8)
      poly(g,'#223759',-26,-20,0,-42,26,-20,26,7,-26,7)
      poly(g,'#443146',-26,-20,-10,-33,-10,7,-26,7)
      poly(g,'#a6c6e7',-34,-19,0,-48,33,-19,25,-17,0,-37,-28,-15)
      line(g,'#e2f1ff',4,-32,-20,0,-47,31,-20)
      for(const offset of [-13,10]){
        if(i<lit)glow(g,offset,-8,34,'#ffb438b8')
        g.fillStyle=i<lit?'#ffdb5e':'#497493'
        g.fillRect(offset-6,-15,12,14)
        line(g,'#49334d',1.6,offset,-15,offset,-1)
        line(g,'#49334d',1.6,offset-6,-8,offset+6,-8)
      }
      g.restore()
    }
  }
  function flakes(g,w,h,t){
    const u=Math.min(w/1100,h/730)
    for(let i=0;i<146;i++){
      const x=w*((i*.618239+Math.sin(i+t*.27)*.021+1)%1)
      const y=h*((i*.271828+t*(.008+.002*(i%6)))%1)
      g.globalAlpha=.39+.47*(.5+.5*Math.sin(i+t))
      if(i%10===0){
        const q=u*(4+i%5)
        poly(g,'#fff',x,y-q*1.4,x+q*.28,y-q*.27,x+q,y,x+q*.28,y+q*.25,x,y+q*1.4,x-q*.28,y+q*.25,x-q,y,x-q*.28,y-q*.27)
      }else oval(g,'#ecfff9',x,y,u*(.7+(i%4)*.6))
    }
    g.globalAlpha=1
  }
  function candy(g,t){
    for(let side of [-1,1]){
      g.save();g.scale(side,1)
      poly(g,side===-1?'#076053':'#02463b',0,306,450,-9,450,61,0,376)
      for(let n=0;n<12;n++){
        const x=n*36,y=323-x*.70
        const offset=Math.min(13,x)
        poly(g,n%2?'#d92339':'#ffedca',x,y,x+19,y-13.3,x+19-offset,y+36.7+offset*.7,x-offset,y+50+offset*.70)
      }
      poly(g,side===-1?'#009897':'#087676',0,311,450,-4,450,20,0,335)
      line(g,'#65f2d8',4,0,315,450,0)
      g.restore()
    }
    for(const i of order){
      const [x,y]=p(i)
      g.save();g.translate(x,y)
      poly(g,'#08898d',0,-63.6,90.4,0,0,63.6,-90.4,0)
      poly(g,i%2===0?'#62ddce':'#6ae4d2',0,-61,87.6,0,0,61,-87.6,0)
      line(g,'#acfff1',1.8,-86.2,0,0,-60,86.2,0)
      if(i%3===1)poly(g,'#b6f9ec41',-51,10,-36,20,15,-30,5,-34)
      g.restore()
    }
  }
  function propTree(g){
    oval(g,'#035a685c',16,6,57,25)
    poly(g,'#8d4519',-12,0,0,8,13,0,13,-26,-12,-26)
    poly(g,'#68340b',0,8,13,0,13,-26,0,-21)
    for(const [w,y] of [[55,-26],[45,-59],[31,-90]]){
      poly(g,'#035736',-w,y,0,y-58,w,y,0,y+14)
      poly(g,'#0e8f4a',-w,y,0,y-58,-7,y+12)
      poly(g,'#13aa4d',-7,y+12,0,y-58,27,y+6)
      poly(g,'#dce6f8',-w*.82,y-11,0,y-61,w*.82,y-11,w*.36,y-17,0,y-6,-w*.39,y-15)
      poly(g,'#fff',-w*.82,y-11,0,y-61,0,y-6,-w*.39,y-15)
      for(const offset of [-.53,.50]){
        const x=w*offset
        oval(g,'#bd600b',x,y,8.5);oval(g,'#ffbd05',x-1,y-1.5,7.5);oval(g,'#fff6ae',x-3,y-4,3)
      }
    }
    star(g,0,-142,22)
  }
  function gift(g){
    oval(g,'#0259685c',14,4,59,24)
    poly(g,'#e82629',-44,-58,0,-34,44,-58,44,-2,0,22,-44,-2)
    poly(g,'#ae1225',0,-34,44,-58,44,-2,0,22)
    poly(g,'#ff4b36',-44,-58,0,-83,44,-58,0,-34)
    for(let s of [-1,1]){
      g.save();g.scale(s,1)
      poly(g,'#f8ac13',17,13,27,7,27,-50,17,-44)
      poly(g,'#ffe551',17,-44,27,-50,-17,-74,-27,-68)
      poly(g,'#ffd137',0,-56,29,-77,16,-91,0,-70)
      poly(g,'#d87a0b',0,-56,29,-77,28,-63)
      g.restore()
    }
    oval(g,'#ffb408',0,-62,11)
  }
  function powder(g){
    oval(g,'#05797774',4,5,39,14)
    for(const [x,y,r] of [[-37,6,6],[36,7,5],[20,2,13],[-20,2,16],[2,-2,24]]){
      poly(g,'#d0def7',x-r,y,x-.6*r,y-r*.64,x+.2*r,y-r,x+r,y,x+.3*r,y+r*.28,x-.6*r,y+r*.26)
      poly(g,'#fff',x-r,y,x-.6*r,y-r*.64,x+.2*r,y-r,x+.17*r,y-r*.16,x-.6*r,y+r*.26)
    }
  }
  function floorArt(g,cell,t){
    if(cell==='o'){
      glow(g,0,0,78,'#fff32fdd')
      poly(g,'#fff7cd',0,-45,65,0,0,45,-65,0)
      poly(g,'#ffbd0f',0,-38,54,0,0,38,-54,0)
      star(g,0,0,24+Math.sin(t*3)*3,'#fff9da')
    }
    if(cell==='~'){
      poly(g,'#af2837',0,-42,61,0,0,42,-61,0)
      poly(g,'#f76832',0,-35,50,0,0,35,-50,0)
      for(let i=-1;i<=1;i++){
        const x=i*15,y=Math.cos(t*4+i)*4
        line(g,'#fff6c6',5,x-3,16+y,x+3,6+y,x-3,-5+y,x+3,-18+y)
      }
    }
  }
  function ball(g,r,a){
    const c=g.createRadialGradient(-.37*r,-.47*r,0,.13*r,.17*r,r*1.15)
    c.addColorStop(0,'#fff');c.addColorStop(.48,'#e5edfe');c.addColorStop(1,'#7097cf')
    oval(g,c,0,0,r)
    g.save();g.beginPath();g.arc(0,0,r,0,tau);g.clip()
    g.rotate(a)
    for(let i=0;i<10;i++){
      const c=tau*i/10
      const xy=[c,c+.63,c+.27].flatMap((b,n)=>[Math.cos(b)*r*(n===2?.47:1.04),Math.sin(b)*r*(n===2?.47:1.04)])
      poly(g,i%3===0?'#486cb41d':'#ffffff4a',...xy)
    }
    g.restore()
    oval(g,'#ffffff9c',-r*.28,-r*.4,r*.24,r*.15)
  }
  function snowman(g,r,t){
    ball(g,r,0)
    g.save();g.translate(0,-1.47*r);g.scale(r/46,r/46)
    line(g,'#793e22',5,-30,47,-62,24,-70,8)
    line(g,'#793e22',5,30,47,62,21,78,14)
    ball(g,33,0)
    oval(g,navy,-12,-2,3.8);oval(g,navy,10,-3,3.8)
    poly(g,'#ff7b08',-4,0,3,8,28,10)
    oval(g,'#d51a34',0,26,35,8)
    line(g,'#ef1d34',13,17,25,17,45,28,58)
    line(g,'#142243',12,-37,-27,38,-27)
    g.fillStyle='#17213a';g.fillRect(-24,-67,48,38)
    g.fillStyle='#c81835';g.fillRect(-24,-44,48,10)
    star(g,11,-38,9)
    g.restore()
  }
  function headline(g,x,y,width){
    g.save();g.translate(x,y);g.rotate(-.105);g.transform(1,0,-.12,1,0,0)
    g.scale(width/500,width/500)
    g.textAlign='center';g.textBaseline='alphabetic'
    for(const [word,baseline,color,size] of [['TINSEL',-9,white,125],['TILT',132,gold,162]]){
      g.font=size+'px Slab, Georgia, serif'
      g.lineJoin='round';g.lineWidth=3.5
      for(let i=17;i>=0;i--){
        g.fillStyle=i===0?color:i>10?'#790e22':'#bc1621'
        g.strokeStyle=g.fillStyle
        g.strokeText(word,i*.7,baseline+i,491);g.fillText(word,i*.7,baseline+i,491)
      }
    }
    g.restore()
  }
  function geometry(w,h){
    const phone=w/h<1.04,u=Math.min(w/1000,h/625)
    const cx=w/2,cy=h/2
    return phone?{x:cx,y:h*.414,s:Math.min(w*.468,h*.271)/450,tx:w*.27,ty:h*.09,tw:Math.min(w*.43,h*.225)}:
      {x:cx+135*u,y:cy-12*u,s:u*.682,tx:cx-320*u,ty:cy-162*u,tw:313*u}
  }
  function drawBoard(g,t,s,pose={}){
    candy(g,t)
    for(const i of order){
      const [x,y]=p(i)
      g.save();g.translate(x,y)
      floorArt(g,Tilt.spot(s,i),t)
      if(pose.markers?.includes(i))oval(g,'#004763a8',0,0,10,7)
      g.restore()
    }
    const [bx,by]=pose.center||p(s.pos),r=pose.radius||radius(s.size)
    const objects=[]
    for(const i of order){
      const fn={T:propTree,G:gift,'*':powder}[Tilt.spot(s,i)]
      if(fn) objects.push({xy:p(i),fn})
    }
    objects.push({xy:[bx,by],fn:g=>{
      oval(g,'#01455f75',8,3,r*1.08,r*.57)
      g.translate(0,-r)
      if(s.done)snowman(g,r,t)
      else ball(g,r,pose.angle||0)
    }})
    for(const {xy,fn} of objects.sort((a,b)=>a.xy[1]-b.xy[1])){
      g.save();g.translate(...xy);fn(g);g.restore()
    }
  }
  const radius=size=>29+Math.min(5,size)*5
  const duration=path=>.13+.116*path.length
  function travel(from,path,fraction){
    const v=Math.max(0,Math.min(1,fraction))
    const d=path.length*(.5-.5*Math.cos(Math.PI*v))
    const i=Math.floor(d),a=i?path[i-1]:from,b=path[i]||a
    const [x,y]=p(a.pos),[nx,ny]=p(b.pos)
    const k=d-i
    return {state:k<.82?a:b,pose:{center:[mix(x,nx,k),mix(y,ny,k)],angle:Math.sign(p(path.at(-1).pos)[0]-p(from.pos)[0])*d*2.6,radius:mix(radius(a.size),radius(b.size),k**4)}}
  }
  globalThis.Christmas={p,geometry,background,village,flakes,headline,drawBoard,duration,travel}
})()
