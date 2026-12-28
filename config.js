// Paste your two Supabase values here. The publishable (anon) key is safe to be public.
const SUPABASE_URL = "https://hlvxrgwiinrzxzjbutgr.supabase.co";
const SUPABASE_KEY = "sb_publishable_xRlwKGDlMYQl5M6IFBVP6A_bh9z-jBq";

const QUESTIONS = [
  { id:"role", q:"Which best describes you?", o:["Business owner","Finance officer or manager","Public or institutional manager","Individual or household","Student"] },
  { id:"purpose", q:"What is your main reason for raising money or borrowing?", o:["Daily operations or living costs","Expansion or investment","Paying off other debt","Emergencies"] },
  { id:"source", q:"Where do you turn first for capital?", o:["Own savings or retained earnings","Bank loan","Cooperative or microfinance","Family or friends","Informal lender","Investors, shares or bonds"] },
  { id:"decider", q:"How is the borrowing decision usually made?", o:["I decide alone","With family or partners","With an adviser or accountant","By a committee or board"] },
  { id:"posture", q:"How much debt are you comfortable with, as a share of your total funding?", o:["Low (under 30%)","Moderate (30–60%)","High (over 60%)"] },
  { id:"ratings", q:"How important is each factor when you decide to borrow?", scale:{ r_cost:"Interest rate and fees", r_repay:"Ability to repay", r_speed:"Speed of approval", r_collateral:"Collateral and requirements", r_risk:"Risk of losing assets" } },
  { id:"barrier", q:"What most often stops you from borrowing?", o:["High interest","Too many requirements","Fear of not being able to pay","Slow processing","Nothing in particular"] },
  { id:"comment", q:"Anything else about how you decide? (optional)", text:true }
];
