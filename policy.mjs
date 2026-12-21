const policy='bridge-v1';
const fields={"agent":["Agent",["Contract","Voice"]],"caseId":["Case",["CS1","CS2"]],"result":["Outcome",["MATCH","HOLD","PASS","FAIL","Unavailable"]],"mode":["Access",["Read","Write"]],"age":["Age (min)",1440]};
function evaluate(input){
 if(!input || !Array.isArray(input.rows)||Object.keys(input).length!==1) throw Error('batch');
 const rows=input.rows, keys=Object.keys(fields);
 if(!rows.length||rows.length>fields[keys[0]][1].length)throw Error('size');
 const ids=[];
 rows.forEach(r=>{
   if(!r||typeof r!=='object'||Object.keys(r).length!==keys.length)throw Error('row');
   keys.forEach(k=>{
     const limit=fields[k][1],v=r[k];
     if(Array.isArray(limit)?limit.indexOf(v)<0:!(typeof v==='number'&&v>=0&&v<=limit&&Math.floor(v)===v))throw Error('field');
   });
   if(ids.indexOf(r[keys[0]])!==-1)throw Error('duplicate');
   ids.push(r[keys[0]]);
 });
 const checks=[{id:'quorum',passed:rows.length===2},
{id:'correlation',passed:rows.length===2&&rows[0].caseId===rows[1].caseId},
{id:'permission',passed:rows.every(r=>r.mode==="Read")},
{id:'response',passed:rows.every(r=>r.result===(r.agent==="Contract"?"MATCH":"PASS"))},
{id:'ttl',passed:rows.every(r=>r.age<5)}];
 const score=summarize(checks);
 const eligible=score.passed===score.total;
 return {decision:eligible?'READY':'STOP',eligible,evidence:{checks,score}};
}

function summarize(checks){
 const failedIds=checks.filter(r=>!r.passed).map(r=>r.id);
 const total=checks.length,passed=total-failedIds.length;
 return {total,passed,failedIds,percent:Math.round(passed/total*100)};
}
export {policy,fields,evaluate};
