import assert from 'node:assert/strict'
import test from 'node:test'
import './tilt.js'
const {tables,start,spot,roll,solution}=globalThis.Tilt

for(const [i,table] of tables.entries()){
  test(table.name+' has a shortest path ending exactly at the requested size',()=>{
    let s=start(table),melted=false
    const moves=solution(s)
    assert.equal(moves.length,[4,4,5,6,7,9][i])
    for(const dir of moves){
      const result=roll(s,dir)
      assert.ok(result.path.length>0)
      for(const q of result.path){
        if(q.size<s.size)melted=true
        assert.ok(q.size>=1)
        s=q
      }
    }
    assert.equal(s.pos,table.finish)
    assert.equal(s.size,table.goal)
    assert.equal(s.turns,moves.length)
    assert.ok(s.done)
    assert.equal(melted,i>=3)
    assert.equal(roll(s,'left').state,s)
    assert.deepEqual(solution(s),[])
  })
}
test('powder counts only on the first pass, snapshots stay immutable',()=>{
  const s=start(tables[0])
  const a=roll(s,'up').state
  assert.equal(a.size,2)
  assert.equal(spot(a,a.pos),'.')
  assert.equal(spot(s,a.pos),'*')
  const b=roll(a,'down').state
  const c=roll(b,'up').state
  assert.equal(c.size,3)
  assert.equal(b.size,3)
  assert.equal(s.size,1)
})
test('an early finish crossing rolls through, but the right size catches mid-roll',()=>{
  const s=start(tables[0])
  const right=roll(s,'right').state
  const pass=roll(right,'down')
  assert.equal(pass.state.pos,24)
  assert.equal(pass.state.done,false)
  const success=roll({...right,size:3},'down')
  assert.equal(success.path.length,1)
  assert.equal(success.state.pos,19)
  assert.ok(success.state.done)
})
test('props and edges stop motion without charging turns',()=>{
  const s=roll(start(tables[0]),'up').state
  assert.equal(roll(s,'up').state,s)
  assert.equal(roll(s,'right').state,s)
  assert.equal(roll(s,'left').path.length,1)
  assert.equal(roll(s,'unknown').state,s)
})
test('steam may shrink repeatedly, but cannot erase the first layer',()=>{
  const s={...start(tables[3]),pos:21,size:1}
  const q=roll(s,'left').state
  assert.equal(q.pos,20)
  assert.equal(q.size,1)
  assert.equal(spot(q,q.pos),'~')
  const warm=roll({...s,size:3},'left').state
  assert.equal(warm.size,2)
  const colder=roll(roll(warm,'right').state,'left').state
  assert.equal(colder.size,1)
})
test('a spent field reports a dead end and remains recoverable by undo',()=>{
  const s=start(tables[2])
  assert.equal(solution({...s,used:2**25-1}),null)
  assert.ok(solution(s))
})
