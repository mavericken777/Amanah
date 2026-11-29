// Candidate pure decision kernel. Inputs MUST be resolved by a trusted server, not supplied by clients.
export const VERSION="8.0.0-UNIFIED-SOVEREIGN";
export const PLANES=Object.freeze(["infrastructure","ai-iot","science","governance","identity","logistics","trade","finance","distribution","command"]);
export const STAGES=Object.freeze(["onboarding","supplier-material","production-readiness","manufacturing","science-qa","marking","origin-warehouse","sinotrans","origin-port","transit","destination-port","importer","distributor","retail","consumer","post-market"]);
export const GATES=Object.freeze(Array.from({length:40},(_,i)=>"LC-"+String(i+1).padStart(2,"0")));
export function evaluateGrant(input,now=Date.now()){
 const blockers=[];
 if(!input||typeof input!=="object"||!Number.isFinite(now)) return {decision:"HOLD",blockers:["invalid-context"]};
 const {objectId,action,policyVersion,authority,obligations,evidence,restrictions,coordination,witness}=input;
 for(const [k,v] of Object.entries({objectId,action,policyVersion})) if(typeof v!=="string"||!v.trim()) blockers.push(k);
 if(authority?.verified!==true||authority?.scopeMatch!==true||!Number.isFinite(authority?.expiresAt)||authority.expiresAt<=now) blockers.push("authority");
 if(!Array.isArray(obligations)||!obligations.length||obligations.some(x=>x?.satisfied!==true)) blockers.push("obligations");
 if(!Array.isArray(evidence)||!evidence.length||evidence.some(x=>x?.verified!==true||!x?.id||!Number.isFinite(x.expiresAt)||x.expiresAt<=now)) blockers.push("evidence");
 if(!Array.isArray(restrictions)||restrictions.length) blockers.push("restrictions");
 if(coordination?.healthy!==true||coordination?.epochCurrent!==true) blockers.push("coordination");
 if(witness?.required!==false && (witness?.qualified!==true||!Array.isArray(witness?.independentIds)||new Set(witness.independentIds).size<3)) blockers.push("witness");
 return {decision:blockers.length?"HOLD":"PERMIT",blockers,objectId,action,policyVersion};
}
export function recognition(facts,query,now=Date.now()){
 if(!Array.isArray(facts)||!query) return "UNKNOWN";
 const match=facts.filter(f=>f.issuer===query.issuer&&f.destination===query.destination&&f.scheme===query.scheme&&f.category===query.category&&f.edition===query.edition&&f.verified===true&&Number.isFinite(f.validFrom)&&Number.isFinite(f.validUntil)&&f.validFrom<=now&&f.validUntil>now);
 if(match.some(f=>f.status==="REVOKED"||f.status==="SUSPENDED")) return "RESTRICTED";
 return match.some(f=>f.status==="RECOGNISED")?"RECOGNISED":"UNKNOWN";
}
export function reconcileRecall(expected,buckets){
 const keys=["held","recovered","disposed","soldNotRecovered","unresolved"];
 if(!Number.isSafeInteger(expected)||expected<0||!buckets||keys.some(k=>!Number.isSafeInteger(buckets[k])||buckets[k]<0)) throw new TypeError("invalid quantities");
 const accounted=keys.reduce((s,k)=>s+buckets[k],0);
 return {accounted,balanced:accounted===expected,physicalClosureEligible:accounted===expected&&buckets.unresolved===0&&buckets.soldNotRecovered===0};
}
export function applicableRegimes({origin,destination,productCategory}){
 const rules=[];
 if(destination==="CN"&&origin!=="CN"&&productCategory==="food") rules.push("GACC-280-CANDIDATE");
 return rules; // candidate only; authoritative market pack must resolve scope.
}
export function mayPerform({actorClass,decisionClass,sourceVerified=false}){
 if(!["D0","D1","D2","D3","D4","D5","D6","C1","C2","C3","C4","C5"].includes(actorClass)) return false;
 if(decisionClass==="D5"||decisionClass==="D6") return actorClass===decisionClass&&sourceVerified===true;
 if(actorClass==="D4") return ["D1","D2","D3","D4"].includes(decisionClass);
 return false; // all other rights require explicit external scoped policy
}
