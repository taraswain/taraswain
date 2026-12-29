import {readFileSync} from 'node:fs'
import {Script,runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
{
const html=readFileSync('tools/index.html','utf8')
const script=html.split('<script>')[1].split('</script>')[0]
new Script(script)
const run=runInNewContext(script.split('const el=id')[0]+';transform')
assert.match(run('a b c d',0,3,1),/c d$/)
assert.match(run('a b c d',1,3,1,1,1),/5 estimated tokens/)
assert.throws(()=>run('a',0,2,2))
assert.throws(()=>run('a',1,5,0,1,-1))
assert.equal(run('  ',1),'')
console.log('Passed tools/index.html')
}