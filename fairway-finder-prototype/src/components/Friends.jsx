export default function Friends(){

const friends=["Jake","Matt","Chris"]

return(
<div>
<h2>Friends</h2>
<ul>
{friends.map((f,i)=>(
<li key={i}>{f}</li>
))}
</ul>
</div>
)
}