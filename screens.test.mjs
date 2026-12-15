import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import screens from './screens.json' with {type:'json'}
test('62 screens and all exported routes resolve',()=>{
 assert.equal(Object.keys(screens).length,62)
 for(const [id,info] of Object.entries(screens)){
  const svg=readFileSync('public/ui/'+id+'.svg','utf8')
  const clicks=[...svg.matchAll(/data-go="([^"]+)"/g)].map(m=>JSON.parse(m[1]))
  for(const action of [...clicks,info.DRAG,info.AFTER_TIMEOUT].filter(Boolean)){
   assert.ok(action[0]===-1||screens[action[0]],id)
  }
  assert.doesNotMatch(svg,/<script|<foreignObject|onload=/i)
 }
})
