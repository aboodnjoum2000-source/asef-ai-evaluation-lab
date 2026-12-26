const fs = require('node:fs')
const assert = require('node:assert/strict')
const html = fs.readFileSync(__dirname+'/index.html','utf8')
const data = html.split('const cases=')[1].split('for(const x of')[0]
const {cases,score} = require('node:vm').runInNewContext('const cases='+data+'; ({cases, score})')
assert.equal(score([0,0,0,0]),0)
assert.equal(score([1,1,1,1]),50)
const expected = [[100,50],[40,100],[100,40]]
expected.forEach(([a,b],i)=>{
  assert.equal(score(cases[i][4]),a)
  assert.equal(score(cases[i][5]),b)
})
console.log('8 scoring checks passed')
if(process.argv.includes('--examples')){
 const rows=cases.slice(0,3).map(([ref,task,a,b,x,y,why],i)=>[
 '## '+(i+1)+'. '+['Arabic announcement','English summary','Arabic to English translation'][i],
 '**Reference**  '+ref,'**Task**  '+task,
 '**A**  '+a,'**B**  '+b,
 '| Response | Accuracy | Grounding | Instructions | Clarity | Total |\n|---|---|---|---|---|---|\n| A | '+x.join(' | ')+' | '+score(x)+' |\n| B | '+y.join(' | ')+' | '+score(y)+' |',
 why,'**Suggested answer**  '+(score(x)>score(y)?a:b)].join('\n\n'))
 fs.writeFileSync('examples.md','# Worked examples\n\nAI-assisted practice material. Scores illustrate one application of the rubric.\n\n'+rows.join('\n\n'))
}
