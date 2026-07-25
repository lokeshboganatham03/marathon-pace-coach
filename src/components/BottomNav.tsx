import {
  Home,
  Calendar,
  Footprints,
  BarChart3
} from "lucide-react";

import { useNavigate } from "react-router-dom";


function BottomNav(){

const navigate = useNavigate();


return (

<div className="
fixed
bottom-0
left-0
right-0
bg-white
border-t
flex
justify-around
p-3
">


<button
onClick={()=>navigate("/")}
className="flex flex-col items-center"
>

<Home size={24}/>

<span className="text-xs">
Home
</span>

</button>



<button
onClick={()=>navigate("/plan")}
className="flex flex-col items-center"
>

<Calendar size={24}/>

<span className="text-xs">
Plan
</span>

</button>



<button
onClick={()=>navigate("/runs")}
className="flex flex-col items-center"
>

<Footprints size={24}/>

<span className="text-xs">
Runs
</span>

</button>




<button
onClick={()=>navigate("/stats")}
className="flex flex-col items-center"
>

<BarChart3 size={24}/>

<span className="text-xs">
Stats
</span>

</button>



</div>

)

}


export default BottomNav;