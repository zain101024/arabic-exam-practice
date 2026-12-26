const {test}=require('node:test'),assert=require('node:assert/strict');
const {scoreExam,papers}=require('./exam');
for(const {items,title} of papers){
  test(title+' — answers and score',()=>{
    for(const q of items)assert.ok(q[1][q[2]]&&q[3]);
    assert.equal(scoreExam(items,items.map(q=>q[2])).score,8);
    assert.equal(scoreExam(items,[]).missing,4);
    assert.equal(scoreExam(items,[items[0][2],null]).score,2);
    assert.equal(scoreExam(items,items.map(q=>(q[2]+1)%3)).score,0);
  });
}
