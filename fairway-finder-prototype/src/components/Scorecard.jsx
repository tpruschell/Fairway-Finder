import { useState } from "react";

export default function Scorecard(){

const [scores,setScores] = useState(Array(18).fill(""));
const [pot,setPot] = useState(0);

function updateScore(i,val){
let s=[...scores];
s[i]=val;
setScores(s);
}

function calcPot(){
let total=0;
scores.forEach(v=>{
if(v!=="") total+=1;
});
setPot(total);
}

return(
<div>
<h2>Live Round</h2>

<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
{scores.map((v,i)=>(
<div key={i} style={{background:"#114f3a",padding:10}}>
Hole {i+1}
<input
value={v}
onChange={(e)=>updateScore(i,e.target.value)}
style={{width:"100%"}}
/>
</div>
))}
</div>

<button onClick={calcPot} style={{marginTop:20}}>Calculate Skins Pot</button>

<p>Current Pot: ${pot}</p>

</div>
)
}