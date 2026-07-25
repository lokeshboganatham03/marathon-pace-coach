interface Props {

  completed: number;

  total: number;

  distanceCompleted: number;

  totalDistance: number;

}


export default function ProgressCard({
  completed,
  total,
  distanceCompleted,
  totalDistance
}: Props) {


const percentage =
total === 0
? 0
: Math.round(
(completed / total) * 100
);


return (

<div className="
bg-white
rounded-xl
shadow
p-5
mb-5
">


<h2 className="
text-lg
font-bold
">
Training Progress
</h2>


<div className="
text-3xl
font-bold
mt-3
">
{percentage}%
</div>


<div className="
mt-3
text-sm
text-gray-600
">

Completed:
{completed}/{total}
workouts

</div>


<div className="
text-sm
text-gray-600
">

Distance:
{distanceCompleted}km /
{totalDistance}km

</div>


</div>

)

}