import { useEffect } from "react";

import {
BrowserRouter,
Routes,
Route
} from "react-router-dom";


import BottomNav from "./components/BottomNav";

import Header from "./components/Header";

import Dashboard from "./features/dashboard/Dashboard";

import TrainingPlan from "./features/plan/TrainingPlan";

import RunTracker from "./features/runs/RunTracker";

import Analytics from "./features/analytics/Analytics";


import { loadPlan } from "./features/plan/loadPlan";



function App(){


 useEffect(() => {
    loadPlan();
  }, []);



return (

<BrowserRouter>


<div className="
min-h-screen
bg-gray-50
pb-20
">


<Header />


<Routes>


<Route
path="/"
element={<Dashboard />}
/>


<Route
path="/plan"
element={<TrainingPlan />}
/>


<Route
path="/runs"
element={<RunTracker />}
/>


<Route
path="/stats"
element={<Analytics />}
/>


</Routes>



<BottomNav />


</div>


</BrowserRouter>

)

}


export default App;