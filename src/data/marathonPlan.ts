export interface TrainingPlan {

  id?: number;

  week: number;

  dateRange: string;

  day: string;

  workout: string;

  distance: number;

  pace: string;

  type: string;

  completed: boolean;

}


export const marathonPlan: TrainingPlan[] = [


  // =====================
  // WEEK 1
  // 20 Jul - 26 Jul
  // =====================

  {
    week:1,
    dateRange:"20 Jul - 26 Jul",
    day:"Tuesday",
    workout:"Recovery Run",
    distance:6,
    pace:"6:15/km",
    type:"RECOVERY",
    completed:false
  },

  {
    week:1,
    dateRange:"20 Jul - 26 Jul",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:1,
    dateRange:"20 Jul - 26 Jul",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:4,
    pace:"5:40/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:1,
    dateRange:"20 Jul - 26 Jul",
    day:"Saturday",
    workout:"Easy Run",
    distance:6,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:1,
    dateRange:"20 Jul - 26 Jul",
    day:"Sunday",
    workout:"Long Run",
    distance:18,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 2
  // 27 Jul - 2 Aug
  // =====================


  {
    week:2,
    dateRange:"27 Jul - 2 Aug",
    day:"Tuesday",
    workout:"5 x 800m Intervals",
    distance:5,
    pace:"4:35-4:50/km",
    type:"INTERVAL",
    completed:false
  },

  {
    week:2,
    dateRange:"27 Jul - 2 Aug",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:2,
    dateRange:"27 Jul - 2 Aug",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:6,
    pace:"5:40/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:2,
    dateRange:"27 Jul - 2 Aug",
    day:"Saturday",
    workout:"Easy Run",
    distance:6,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:2,
    dateRange:"27 Jul - 2 Aug",
    day:"Sunday",
    workout:"Long Run",
    distance:22,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 3
  // 3 Aug - 9 Aug
  // =====================


  {
    week:3,
    dateRange:"3 Aug - 9 Aug",
    day:"Tuesday",
    workout:"6 x 800m Intervals",
    distance:6,
    pace:"4:35-4:50/km",
    type:"INTERVAL",
    completed:false
  },

  {
    week:3,
    dateRange:"3 Aug - 9 Aug",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:10,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:3,
    dateRange:"3 Aug - 9 Aug",
    day:"Friday",
    workout:"Tempo Run",
    distance:10,
    pace:"5:05-5:20/km",
    type:"TEMPO",
    completed:false
  },

  {
    week:3,
    dateRange:"3 Aug - 9 Aug",
    day:"Saturday",
    workout:"Recovery Run",
    distance:6,
    pace:"6:20-6:45/km",
    type:"RECOVERY",
    completed:false
  },

  {
    week:3,
    dateRange:"3 Aug - 9 Aug",
    day:"Sunday",
    workout:"Long Run",
    distance:24,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 4
  // 10 Aug - 16 Aug
  // =====================


  {
    week:4,
    dateRange:"10 Aug - 16 Aug",
    day:"Tuesday",
    workout:"6 x 1km Intervals",
    distance:8,
    pace:"4:35-4:50/km",
    type:"INTERVAL",
    completed:false
  },

  {
    week:4,
    dateRange:"10 Aug - 16 Aug",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:10,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:4,
    dateRange:"10 Aug - 16 Aug",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:12,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:4,
    dateRange:"10 Aug - 16 Aug",
    day:"Saturday",
    workout:"Easy Run",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:4,
    dateRange:"10 Aug - 16 Aug",
    day:"Sunday",
    workout:"Long Run",
    distance:26,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },

    // =====================
  // WEEK 5
  // 17 Aug - 23 Aug
  // =====================


  {
    week:5,
    dateRange:"17 Aug - 23 Aug",
    day:"Tuesday",
    workout:"Tempo Run",
    distance:10,
    pace:"5:05-5:20/km",
    type:"TEMPO",
    completed:false
  },

  {
    week:5,
    dateRange:"17 Aug - 23 Aug",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:10,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:5,
    dateRange:"17 Aug - 23 Aug",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:14,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:5,
    dateRange:"17 Aug - 23 Aug",
    day:"Saturday",
    workout:"Easy Run",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:5,
    dateRange:"17 Aug - 23 Aug",
    day:"Sunday",
    workout:"Long Run",
    distance:28,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 6 - RECOVERY WEEK
  // 24 Aug - 30 Aug
  // =====================


  {
    week:6,
    dateRange:"24 Aug - 30 Aug",
    day:"Tuesday",
    workout:"5 x 1km Intervals",
    distance:5,
    pace:"4:35-4:50/km",
    type:"INTERVAL",
    completed:false
  },

  {
    week:6,
    dateRange:"24 Aug - 30 Aug",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:6,
    dateRange:"24 Aug - 30 Aug",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:12,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:6,
    dateRange:"24 Aug - 30 Aug",
    day:"Saturday",
    workout:"Recovery Run",
    distance:6,
    pace:"6:20-6:45/km",
    type:"RECOVERY",
    completed:false
  },

  {
    week:6,
    dateRange:"24 Aug - 30 Aug",
    day:"Sunday",
    workout:"Recovery Long Run",
    distance:24,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 7
  // 31 Aug - 6 Sep
  // =====================


  {
    week:7,
    dateRange:"31 Aug - 6 Sep",
    day:"Tuesday",
    workout:"Tempo Run",
    distance:12,
    pace:"5:05-5:20/km",
    type:"TEMPO",
    completed:false
  },

  {
    week:7,
    dateRange:"31 Aug - 6 Sep",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:10,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:7,
    dateRange:"31 Aug - 6 Sep",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:14,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:7,
    dateRange:"31 Aug - 6 Sep",
    day:"Saturday",
    workout:"Easy Run",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:7,
    dateRange:"31 Aug - 6 Sep",
    day:"Sunday",
    workout:"Long Run",
    distance:30,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 8 - PEAK WEEK ⭐
  // 7 Sep - 13 Sep
  // =====================


  {
    week:8,
    dateRange:"7 Sep - 13 Sep",
    day:"Tuesday",
    workout:"6 x 1km Intervals",
    distance:8,
    pace:"4:35-4:50/km",
    type:"INTERVAL",
    completed:false
  },

  {
    week:8,
    dateRange:"7 Sep - 13 Sep",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:10,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:8,
    dateRange:"7 Sep - 13 Sep",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:16,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:8,
    dateRange:"7 Sep - 13 Sep",
    day:"Saturday",
    workout:"Easy Run",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:8,
    dateRange:"7 Sep - 13 Sep",
    day:"Sunday",
    workout:"Peak Long Run ⭐",
    distance:32,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },

    // =====================
  // WEEK 9
  // 14 Sep - 20 Sep
  // =====================


  {
    week:9,
    dateRange:"14 Sep - 20 Sep",
    day:"Tuesday",
    workout:"Tempo Run",
    distance:12,
    pace:"5:05-5:20/km",
    type:"TEMPO",
    completed:false
  },

  {
    week:9,
    dateRange:"14 Sep - 20 Sep",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:10,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:9,
    dateRange:"14 Sep - 20 Sep",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:14,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:9,
    dateRange:"14 Sep - 20 Sep",
    day:"Saturday",
    workout:"Easy Run",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:9,
    dateRange:"14 Sep - 20 Sep",
    day:"Sunday",
    workout:"Long Run",
    distance:28,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 10
  // 21 Sep - 27 Sep
  // =====================


  {
    week:10,
    dateRange:"21 Sep - 27 Sep",
    day:"Tuesday",
    workout:"5 x 800m Intervals",
    distance:5,
    pace:"4:35-4:50/km",
    type:"INTERVAL",
    completed:false
  },

  {
    week:10,
    dateRange:"21 Sep - 27 Sep",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:10,
    dateRange:"21 Sep - 27 Sep",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:12,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:10,
    dateRange:"21 Sep - 27 Sep",
    day:"Saturday",
    workout:"Easy Run",
    distance:6,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:10,
    dateRange:"21 Sep - 27 Sep",
    day:"Sunday",
    workout:"Long Run",
    distance:24,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 11 - TAPER WEEK
  // 28 Sep - 4 Oct
  // =====================


  {
    week:11,
    dateRange:"28 Sep - 4 Oct",
    day:"Tuesday",
    workout:"Tempo Run",
    distance:8,
    pace:"5:05-5:20/km",
    type:"TEMPO",
    completed:false
  },

  {
    week:11,
    dateRange:"28 Sep - 4 Oct",
    day:"Wednesday",
    workout:"Easy Run + Strength",
    distance:8,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:11,
    dateRange:"28 Sep - 4 Oct",
    day:"Friday",
    workout:"Marathon Pace Run",
    distance:8,
    pace:"5:35-5:41/km",
    type:"MARATHON_PACE",
    completed:false
  },

  {
    week:11,
    dateRange:"28 Sep - 4 Oct",
    day:"Saturday",
    workout:"Easy Run",
    distance:5,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:11,
    dateRange:"28 Sep - 4 Oct",
    day:"Sunday",
    workout:"Long Run",
    distance:16,
    pace:"5:55-6:15/km",
    type:"LONG_RUN",
    completed:false
  },


  // =====================
  // WEEK 12 - RACE WEEK 🏁
  // 5 Oct - 11 Oct
  // =====================


  {
    week:12,
    dateRange:"5 Oct - 11 Oct",
    day:"Tuesday",
    workout:"Easy Run",
    distance:6,
    pace:"6:00-6:20/km",
    type:"EASY",
    completed:false
  },

  {
    week:12,
    dateRange:"5 Oct - 11 Oct",
    day:"Wednesday",
    workout:"Easy Run + Strides",
    distance:5,
    pace:"Easy + Strides",
    type:"EASY",
    completed:false
  },

  {
    week:12,
    dateRange:"5 Oct - 11 Oct",
    day:"Friday",
    workout:"Rest Day",
    distance:0,
    pace:"-",
    type:"REST",
    completed:false
  },

  {
    week:12,
    dateRange:"5 Oct - 11 Oct",
    day:"Saturday",
    workout:"Shakeout Run",
    distance:3,
    pace:"Easy",
    type:"RECOVERY",
    completed:false
  },

  {
    week:12,
    dateRange:"5 Oct - 11 Oct",
    day:"Sunday",
    workout:"🏁 Nike Melbourne Marathon 2026",
    distance:42.2,
    pace:"5:41/km Target",
    type:"RACE",
    completed:false
  }

];

console.log("MARATHON ARRAY LENGTH:", marathonPlan.length);