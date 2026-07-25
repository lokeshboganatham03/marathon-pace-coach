import {
  CalendarDays,
  Footprints,
  Target,
  TrendingUp
} from "lucide-react";


function Dashboard(){

const marathonDate =
new Date("2026-10-11");


const today =
new Date();


const daysLeft =
Math.ceil(
  (marathonDate.getTime() - today.getTime())
  /
  (1000 * 60 * 60 * 24)
);


return (

<div className="p-5 space-y-5">


<h1 className="text-3xl font-bold">

Marathon Pace Improvement

</h1>


<p className="text-gray-500">

Nike Melbourne Marathon 2026

</p>



<div className="
bg-black
text-white
rounded-2xl
p-5
">

<div className="flex items-center gap-3">

<Target />

<div>

<p className="text-sm">
Goal
</p>

<h2 className="text-2xl font-bold">
Sub 4 Hours
</h2>

</div>

</div>


<p className="mt-4 text-lg">

{daysLeft} days remaining

</p>


</div>




<div className="
grid
grid-cols-2
gap-4
">



<div className="
bg-white
rounded-xl
shadow
p-4
">

<CalendarDays />

<p className="mt-2 text-gray-500">
Training
</p>

<h3 className="font-bold">
Week 1 / 12
</h3>


</div>




<div className="
bg-white
rounded-xl
shadow
p-4
">

<Footprints />


<p className="mt-2 text-gray-500">
This Week
</p>


<h3 className="font-bold">
40 km
</h3>


</div>



</div>





<div className="
bg-white
rounded-xl
shadow
p-5
">


<div className="flex gap-3">

<TrendingUp />


<h2 className="font-bold">
Performance
</h2>


</div>


<div className="mt-4 space-y-2">


<p>
Half Marathon:
<strong> 1:51:09</strong>
</p>


<p>
Target Marathon:
<strong> Sub 4:00</strong>
</p>


<p>
Target Pace:
<strong> 5:41/km</strong>
</p>


</div>


</div>



</div>


)

}


export default Dashboard;