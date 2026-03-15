export default function Marketplace(){

const listings=[
{title:"TaylorMade Driver",price:250},
{title:"Scotty Cameron Putter",price:350},
{title:"Titleist Iron Set",price:700}
]

return(
<div>
<h2>Marketplace</h2>

{listings.map((l,i)=>(
<div key={i} style={{background:"#114f3a",padding:10,marginBottom:10}}>
<h3>{l.title}</h3>
<p>${l.price}</p>
<button>Buy</button>
</div>
))}

</div>
)
}