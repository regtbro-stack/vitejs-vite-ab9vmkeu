import React, { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Home, Users, Briefcase, ClipboardList, DollarSign, Activity, Phone, FileText, Bell, PlusCircle, MapPin, ShieldAlert } from "lucide-react";

const initialLeads = [
  { id: 1, name: "Banner Desert Case Mgmt", type: "Hospital", contact: "Discharge Planner", phone: "", status: "Warm", nextFollowUp: "Day 3", notes: "Fast-start angle" },
  { id: 2, name: "Encompass Rehab Mesa", type: "Rehab", contact: "Social Worker", phone: "", status: "New", nextFollowUp: "Day 1", notes: "Prevent readmissions" },
  { id: 3, name: "Family Referral", type: "Needs Help Now", contact: "Daughter", phone: "", status: "Referral", nextFollowUp: "Today", notes: "Urgent support needed" },
];

const initialClients = [
  { id: 1, name: "Client A", hoursPerDay: 8, daysPerWeek: 5, rate: 35, caregiver: "Caregiver 1", status: "Active" },
  { id: 2, name: "Client B", hoursPerDay: 24, daysPerWeek: 7, rate: 40, caregiver: "Caregiver 2", status: "Active" },
];

const initialCaregivers = [
  { id: 1, name: "Caregiver 1", assigned: "Client A", completedLog: true },
  { id: 2, name: "Caregiver 2", assigned: "Client B", completedLog: false },
];

const referralSources = {
  highValue: [
    "Hospital discharge planners",
    "Hospital case managers",
    "Hospital social workers",
    "Rehab facility discharge coordinators",
    "Skilled nursing facility social workers",
    "Assisted living communities",
    "Hospice agencies",
    "Home health agencies",
    "Senior placement agencies",
    "Geriatric care managers",
    "Physicians’ offices",
    "Neurology offices",
    "Orthopedic offices",
    "Churches and senior ministries",
    "Community senior centers",
  ],
  needsHelpNow: [
    "Facebook community groups",
    "Nextdoor",
    "Family caregiver groups",
    "Word-of-mouth referrals",
    "Past clients and families",
    "Friends and community connectors",
    "Church groups",
    "Emergency family situations",
  ],
};

const placesToGo = [
  { name: "Banner Desert Medical Center", category: "Hospital", target: "Discharge planner / case manager", script: "We help patients transition safely home with reliable in-home care. We can start within 24 to 48 hours.", notes: "Large discharge volume" },
  { name: "Chandler Regional Medical Center", category: "Hospital", target: "Social worker / discharge planner", script: "We’re a reliable option when families need help at home after discharge.", notes: "Follow up weekly" },
  { name: "Encompass Health Rehabilitation Hospital of Mesa", category: "Rehab", target: "Social worker / discharge coordinator", script: "We help prevent readmissions by supporting patients safely at home.", notes: "High-conversion source" },
  { name: "Dignity Health East Valley Rehabilitation Hospital", category: "Rehab", target: "Discharge coordinator", script: "We support families with dependable caregivers and flexible schedules after rehab.", notes: "Great for 24-hour leads" },
  { name: "Primary Care Offices", category: "Doctors", target: "Office manager / resource coordinator", script: "We support patients after hospital visits, falls, or mobility changes.", notes: "Leave referral packet" },
  { name: "Facebook Groups / Nextdoor", category: "Needs Help Now", target: "Families needing immediate help", script: "If anyone has a loved one needing help at home, we provide reliable caregivers and can start quickly.", notes: "Post daily" },
];

const scripts = {
  firstContact: "Hi, I’m Reggie with Sonoran Comfort First Home Care. We help patients transition safely home with reliable in-home care. We can typically start within 24 to 48 hours. I wanted to introduce our company and be a resource when someone needs help at home.",
  hospital: "Hi, I’m Reggie with Sonoran Comfort First Home Care. We provide premium in-home care for patients going home who still need support. We help families who are not ready to manage everything alone, and we can start quickly. I’d love to be a reliable resource for your team when someone needs help after discharge.",
  rehab: "We help rehab patients continue safely at home once they discharge. We provide dependable caregivers, flexible schedules, and 24-hour care when needed.",
  assistedLiving: "We provide private-duty one-on-one care for residents who need more support than the community provides.",
  doctor: "We support patients who need non-medical care at home, especially after hospitalization, falls, mobility changes, or caregiver burnout in the family.",
  urgentFamily: "I understand. Let’s take this one step at a time. Tell me what’s going on right now. We can help relieve some of this pressure quickly and get care started as soon as possible.",
  followUp: "Hi, this is Reggie with Sonoran Comfort First Home Care. I’m just checking in to see if you’ve had any patients or families lately who may need support at home. We’re ready to help quickly.",
  close: "Let’s schedule a quick assessment so we can get care started right away and take pressure off the family.",
};

const objections = [
  {
    objection: "We already have companies we use.",
    response: "I understand. I’m not asking you to replace anyone. I’d just like to be another reliable option when a family needs fast support.",
  },
  {
    objection: "Leave your card.",
    response: "Absolutely. I’ll leave this with you. What’s the best name and number for me to follow up with next week?",
  },
  {
    objection: "We don’t really handle that.",
    response: "No problem. Is there someone else here or in your network who usually helps families with outside care resources?",
  },
  {
    objection: "Families usually find their own care.",
    response: "That makes sense. We can be a great option for families who are overwhelmed and need someone dependable quickly.",
  },
];

const dailyPlaybook = [
  "Morning (8 AM–11 AM): Visit 2–3 hospitals / rehab facilities",
  "Midday (11 AM–2 PM): Make calls and do follow-ups",
  "Afternoon (2 PM–5 PM): 1–2 office visits plus relationship building",
  "End of day: Log all contacts, update pipeline, set next follow-up",
];

const weeklySchedule = [
  "Monday: Hospitals + follow-up calls",
  "Tuesday: Rehab facilities + assisted living",
  "Wednesday: Doctors’ offices + hospice + home health",
  "Thursday: Repeat best-performing places + follow-ups",
  "Friday: Referral partner check-ins + social outreach + pipeline review",
];

const followUpSystem = [
  "Day 1: First visit or call",
  "Day 3: Follow-up call",
  "Day 7: Second check-in",
  "Day 14: Third check-in",
  "Day 21: Drop-by or email",
  "Day 30: Relationship follow-up",
];

const successSystem = [
  "If it’s not tracked, it didn’t happen.",
  "No activity = no clients.",
  "Consistency + follow-up + relationships = predictable revenue.",
  "Daily minimums: 5–10 calls, 2–4 visits, 5 follow-ups, 1 appointment set.",
  "Weekly minimums: 10 visits, 25 calls, 20 follow-ups, 2 assessments, 1+ client close.",
];

const caregiverChecklistItems = [
  "Medications given",
  "Breakfast provided",
  "Lunch provided",
  "Dinner provided",
  "Fluids given",
  "Bath/Shower completed",
  "Oral hygiene",
  "Toileting assistance",
  "Mobility/Exercise",
  "Vitals checked",
  "Skin check (bruises/cuts)",
  "Laundry completed",
  "Light housekeeping",
];

const commissions = [
  { rep: "Rep 1", client: "Client A", revenue: 7500, upfront: 300, percent: 0.05, monthsPaid: 2 },
  { rep: "Rep 2", client: "Client B", revenue: 29000, upfront: 500, percent: 0.05, monthsPaid: 1 },
];

function money(client) {
  const monthlyRevenue = client.rate * client.hoursPerDay * client.daysPerWeek * 4.33;
  const payRate = 20;
  const payrollCost = payRate * client.hoursPerDay * client.daysPerWeek * 4.33;
  const profit = monthlyRevenue - payrollCost;
  return { monthlyRevenue, payrollCost, profit };
}

function MetricCard({ title, value, hint, icon: Icon }) {
  return (
    <Card className="rounded-2xl shadow-sm border-slate-200">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="text-2xl font-semibold mt-1">{value}</p>
            {hint ? <p className="text-xs text-slate-500 mt-2">{hint}</p> : null}
          </div>
          <div className="p-2 rounded-xl bg-slate-100">
            <Icon className="h-5 w-5 text-slate-700" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function SonoranCEOSoftwareSystem() {
  const [active, setActive] = useState("dashboard");
  const [leads, setLeads] = useState(initialLeads);
  const [clients] = useState(initialClients);
  const [caregivers] = useState(initialCaregivers);
  const [leadForm, setLeadForm] = useState({ name: "", type: "Hospital", contact: "", phone: "", status: "New", nextFollowUp: "Day 1", notes: "" });
  const [careNotes, setCareNotes] = useState("");
  const [checked, setChecked] = useState({});

  const totals = useMemo(() => {
    const calc = clients.map(money);
    const revenue = calc.reduce((a, b) => a + b.monthlyRevenue, 0);
    const payroll = calc.reduce((a, b) => a + b.payrollCost, 0);
    const profit = calc.reduce((a, b) => a + b.profit, 0);
    return {
      revenue,
      payroll,
      profit,
      activeClients: clients.length,
      activeCaregivers: caregivers.length,
      leads: leads.length,
      followUps: leads.filter((l) => ["Today", "Day 1", "Day 3"].includes(l.nextFollowUp)).length,
    };
  }, [clients, caregivers, leads]);

  const nav = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "sales", label: "Sales System", icon: Briefcase },
    { id: "pipeline", label: "Pipeline", icon: Activity },
    { id: "places", label: "Places to Go", icon: MapPin },
    { id: "clients", label: "Clients", icon: Users },
    { id: "caregivers", label: "Caregivers", icon: ClipboardList },
    { id: "money", label: "Money & Payroll", icon: DollarSign },
    { id: "commissions", label: "Commissions", icon: FileText },
    { id: "reports", label: "Reports", icon: Bell },
  ];

  const addLead = () => {
    if (!leadForm.name.trim()) return;
    setLeads((prev) => [
      ...prev,
      { id: Date.now(), ...leadForm },
    ]);
    setLeadForm({ name: "", type: "Hospital", contact: "", phone: "", status: "New", nextFollowUp: "Day 1", notes: "" });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] min-h-screen">
        <aside className="border-r border-slate-200 bg-white p-4 lg:p-5">
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.2em] text-slate-500">Software System</div>
            <h1 className="text-xl font-bold mt-2 leading-tight">Sonoran Comfort First Home Care</h1>
            <p className="text-sm text-slate-500 mt-2">CEO Command Center</p>
          </div>
          <div className="space-y-1">
            {nav.map((item) => {
              const Icon = item.icon;
              const selected = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActive(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition ${selected ? "bg-slate-900 text-white" : "hover:bg-slate-100 text-slate-700"}`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
          <Card className="mt-6 rounded-2xl border-slate-200">
            <CardContent className="p-4">
              <p className="text-xs text-slate-500">Daily minimum</p>
              <div className="mt-3 space-y-2 text-sm">
                <div>5–10 calls</div>
                <div>2–4 visits</div>
                <div>5 follow-ups</div>
                <div>1 appointment set</div>
              </div>
            </CardContent>
          </Card>
        </aside>

        <main className="p-4 md:p-6 lg:p-8">
          {active === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Dashboard</h2>
                <p className="text-slate-500 mt-1">Run the company from one screen.</p>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
                <MetricCard title="Active Clients" value={totals.activeClients} hint="Current care cases" icon={Users} />
                <MetricCard title="Monthly Revenue" value={`$${Math.round(totals.revenue).toLocaleString()}`} hint="Based on active roster" icon={DollarSign} />
                <MetricCard title="Monthly Payroll" value={`$${Math.round(totals.payroll).toLocaleString()}`} hint="Estimated at $20/hr" icon={ClipboardList} />
                <MetricCard title="Follow-Ups Due" value={totals.followUps} hint="Today / Day 1 / Day 3" icon={Bell} />
              </div>
              <div className="grid xl:grid-cols-3 gap-4">
                <Card className="xl:col-span-2 rounded-2xl">
                  <CardHeader>
                    <CardTitle>Today’s CEO Focus</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    {dailyPlaybook.map((item, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-100">{item}</div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="rounded-2xl">
                  <CardHeader>
                    <CardTitle>Success System</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    {successSystem.map((item, i) => (
                      <div key={i} className="flex gap-2"><span>•</span><span>{item}</span></div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {active === "sales" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Sales System</h2>
                <p className="text-slate-500 mt-1">Step 1–15 playbook, scripts, objections, close, daily execution.</p>
              </div>
              <Tabs defaultValue="playbook" className="space-y-4">
                <TabsList className="flex flex-wrap h-auto">
                  <TabsTrigger value="playbook">Playbook</TabsTrigger>
                  <TabsTrigger value="scripts">Scripts</TabsTrigger>
                  <TabsTrigger value="objections">Objections</TabsTrigger>
                  <TabsTrigger value="followup">Follow-Up</TabsTrigger>
                </TabsList>
                <TabsContent value="playbook">
                  <div className="grid xl:grid-cols-2 gap-4">
                    <Card className="rounded-2xl">
                      <CardHeader><CardTitle>High-Value Referral Sources</CardTitle></CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        {referralSources.highValue.map((s, i) => <div key={i} className="p-2 rounded-lg bg-slate-100">{s}</div>)}
                      </CardContent>
                    </Card>
                    <Card className="rounded-2xl">
                      <CardHeader><CardTitle>Fast “Needs Help Now” Sources</CardTitle></CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        {referralSources.needsHelpNow.map((s, i) => <div key={i} className="p-2 rounded-lg bg-slate-100">{s}</div>)}
                      </CardContent>
                    </Card>
                    <Card className="rounded-2xl xl:col-span-2">
                      <CardHeader><CardTitle>Weekly Contact Plan</CardTitle></CardHeader>
                      <CardContent className="grid md:grid-cols-2 gap-3 text-sm">
                        <div className="p-3 rounded-xl bg-slate-100">10 in-person visits</div>
                        <div className="p-3 rounded-xl bg-slate-100">25 phone calls</div>
                        <div className="p-3 rounded-xl bg-slate-100">20 follow-up touches</div>
                        <div className="p-3 rounded-xl bg-slate-100">5 new relationships started</div>
                        <div className="p-3 rounded-xl bg-slate-100">2 assessments booked</div>
                        <div className="p-3 rounded-xl bg-slate-100">1+ client close</div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                <TabsContent value="scripts">
                  <div className="grid xl:grid-cols-2 gap-4">
                    {Object.entries(scripts).map(([key, text]) => (
                      <Card key={key} className="rounded-2xl">
                        <CardHeader><CardTitle className="capitalize">{key.replace(/([A-Z])/g, " $1")}</CardTitle></CardHeader>
                        <CardContent><p className="text-sm leading-6 text-slate-700">{text}</p></CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="objections">
                  <div className="space-y-4">
                    {objections.map((item, i) => (
                      <Card key={i} className="rounded-2xl">
                        <CardHeader><CardTitle>{item.objection}</CardTitle></CardHeader>
                        <CardContent><p className="text-sm text-slate-700">{item.response}</p></CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                <TabsContent value="followup">
                  <div className="grid xl:grid-cols-2 gap-4">
                    <Card className="rounded-2xl">
                      <CardHeader><CardTitle>Follow-Up Timeline</CardTitle></CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        {followUpSystem.map((item, i) => <div key={i} className="p-3 rounded-xl bg-slate-100">{item}</div>)}
                      </CardContent>
                    </Card>
                    <Card className="rounded-2xl">
                      <CardHeader><CardTitle>Weekly Schedule</CardTitle></CardHeader>
                      <CardContent className="space-y-2 text-sm">
                        {weeklySchedule.map((item, i) => <div key={i} className="p-3 rounded-xl bg-slate-100">{item}</div>)}
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          )}

          {active === "pipeline" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-2xl font-semibold">Pipeline</h2>
                  <p className="text-slate-500 mt-1">Track every relationship from new lead to client.</p>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="rounded-xl"><PlusCircle className="mr-2 h-4 w-4" />Add New Lead</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader><DialogTitle>Add Lead</DialogTitle></DialogHeader>
                    <div className="grid gap-3">
                      <Input placeholder="Lead name" value={leadForm.name} onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })} />
                      <Input placeholder="Contact" value={leadForm.contact} onChange={(e) => setLeadForm({ ...leadForm, contact: e.target.value })} />
                      <Input placeholder="Phone" value={leadForm.phone} onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })} />
                      <Select value={leadForm.type} onValueChange={(v) => setLeadForm({ ...leadForm, type: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Hospital">Hospital</SelectItem>
                          <SelectItem value="Rehab">Rehab</SelectItem>
                          <SelectItem value="Doctors">Doctors</SelectItem>
                          <SelectItem value="Needs Help Now">Needs Help Now</SelectItem>
                        </SelectContent>
                      </Select>
                      <Select value={leadForm.status} onValueChange={(v) => setLeadForm({ ...leadForm, status: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="New">New</SelectItem>
                          <SelectItem value="Warm">Warm</SelectItem>
                          <SelectItem value="Referral">Referral</SelectItem>
                          <SelectItem value="Client">Client</SelectItem>
                        </SelectContent>
                      </Select>
                      <Textarea placeholder="Notes" value={leadForm.notes} onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })} />
                      <Button onClick={addLead}>Save Lead</Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              <Card className="rounded-2xl">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Contact</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Next Follow-Up</TableHead>
                        <TableHead>Notes</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leads.map((lead) => (
                        <TableRow key={lead.id}>
                          <TableCell className="font-medium">{lead.name}</TableCell>
                          <TableCell>{lead.type}</TableCell>
                          <TableCell>{lead.contact}</TableCell>
                          <TableCell><Badge variant="secondary">{lead.status}</Badge></TableCell>
                          <TableCell>{lead.nextFollowUp}</TableCell>
                          <TableCell>{lead.notes}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          )}

          {active === "places" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Places to Go</h2>
                <p className="text-slate-500 mt-1">Hit list with who to contact and what to say.</p>
              </div>
              <div className="grid xl:grid-cols-2 gap-4">
                {placesToGo.map((place, i) => (
                  <Card key={i} className="rounded-2xl">
                    <CardHeader>
                      <div className="flex items-center justify-between gap-3">
                        <CardTitle>{place.name}</CardTitle>
                        <Badge>{place.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 text-sm">
                      <div><span className="font-medium">Who to contact:</span> {place.target}</div>
                      <div><span className="font-medium">What to say:</span> {place.script}</div>
                      <div><span className="font-medium">Notes:</span> {place.notes}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {active === "clients" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Client System</h2>
                <p className="text-slate-500 mt-1">Client profile, schedule, revenue, and assigned caregiver.</p>
              </div>
              <div className="grid xl:grid-cols-2 gap-4">
                {clients.map((client) => {
                  const m = money(client);
                  return (
                    <Card key={client.id} className="rounded-2xl">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>{client.name}</CardTitle>
                          <Badge>{client.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="grid grid-cols-2 gap-3 text-sm">
                        <div className="p-3 rounded-xl bg-slate-100">Hours/day: {client.hoursPerDay}</div>
                        <div className="p-3 rounded-xl bg-slate-100">Days/week: {client.daysPerWeek}</div>
                        <div className="p-3 rounded-xl bg-slate-100">Rate: ${client.rate}/hr</div>
                        <div className="p-3 rounded-xl bg-slate-100">Caregiver: {client.caregiver}</div>
                        <div className="p-3 rounded-xl bg-slate-100">Revenue: ${Math.round(m.monthlyRevenue).toLocaleString()}</div>
                        <div className="p-3 rounded-xl bg-slate-100">Profit est.: ${Math.round(m.profit).toLocaleString()}</div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}

          {active === "caregivers" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Caregiver System</h2>
                <p className="text-slate-500 mt-1">Checklist logs, care notes, incidents, and assignments.</p>
              </div>
              <div className="grid xl:grid-cols-3 gap-4">
                <Card className="xl:col-span-1 rounded-2xl">
                  <CardHeader><CardTitle>Assigned Caregivers</CardTitle></CardHeader>
                  <CardContent className="space-y-3">
                    {caregivers.map((c) => (
                      <div key={c.id} className="p-3 rounded-xl bg-slate-100 text-sm">
                        <div className="font-medium">{c.name}</div>
                        <div>Assigned: {c.assigned}</div>
                        <div>Daily log: {c.completedLog ? "Complete" : "Pending"}</div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="xl:col-span-2 rounded-2xl">
                  <CardHeader><CardTitle>Daily Checklist Log</CardTitle></CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-3">
                      {caregiverChecklistItems.map((item) => (
                        <label key={item} className="flex items-center gap-3 p-3 rounded-xl bg-slate-100 text-sm cursor-pointer">
                          <Checkbox checked={!!checked[item]} onCheckedChange={(v) => setChecked({ ...checked, [item]: !!v })} />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Notes / Observations</p>
                      <Textarea value={careNotes} onChange={(e) => setCareNotes(e.target.value)} placeholder="Mood, pain, behavior, incidents, appetite, bruises, cuts, family updates, anything unusual..." className="min-h-[140px]" />
                    </div>
                    <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-sm">
                      <div className="font-medium flex items-center gap-2"><ShieldAlert className="h-4 w-4" />Incident Section</div>
                      <div className="mt-2 text-slate-700">If there is a fall, injury, medication issue, bruise, cut, or behavior issue, document it immediately and notify family / manager.</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {active === "money" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Money & Payroll</h2>
                <p className="text-slate-500 mt-1">Revenue, payroll, profit, reserves, and owner draw view.</p>
              </div>
              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
                <MetricCard title="Revenue" value={`$${Math.round(totals.revenue).toLocaleString()}`} icon={DollarSign} />
                <MetricCard title="Payroll" value={`$${Math.round(totals.payroll).toLocaleString()}`} icon={ClipboardList} />
                <MetricCard title="Estimated Profit" value={`$${Math.round(totals.profit).toLocaleString()}`} icon={Activity} />
                <MetricCard title="Tax Reserve" value={`$${Math.round(totals.profit * 0.25).toLocaleString()}`} icon={FileText} />
              </div>
              <Card className="rounded-2xl">
                <CardHeader><CardTitle>Bank & Payroll Setup</CardTitle></CardHeader>
                <CardContent className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-xl bg-slate-100">
                    <div className="font-medium mb-2">Business Banking</div>
                    <div>1. Open Operating Account</div>
                    <div>2. Open Payroll / Tax Account</div>
                    <div>3. Keep business and personal money separate</div>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-100">
                    <div className="font-medium mb-2">Payroll Setup</div>
                    <div>1. Use payroll service</div>
                    <div>2. Weekly payroll recommended</div>
                    <div>3. Complete W-4, I-9, direct deposit before first shift</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {active === "commissions" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Commission System</h2>
                <p className="text-slate-500 mt-1">Upfront bonus + residual tracking.</p>
              </div>
              <Card className="rounded-2xl">
                <CardContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Rep</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Revenue</TableHead>
                        <TableHead>Upfront</TableHead>
                        <TableHead>%</TableHead>
                        <TableHead>Monthly Commission</TableHead>
                        <TableHead>Months Paid</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {commissions.map((row, i) => (
                        <TableRow key={i}>
                          <TableCell>{row.rep}</TableCell>
                          <TableCell>{row.client}</TableCell>
                          <TableCell>${row.revenue.toLocaleString()}</TableCell>
                          <TableCell>${row.upfront.toLocaleString()}</TableCell>
                          <TableCell>{Math.round(row.percent * 100)}%</TableCell>
                          <TableCell>${Math.round(row.revenue * row.percent).toLocaleString()}</TableCell>
                          <TableCell>{row.monthsPaid}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
              <Card className="rounded-2xl">
                <CardHeader><CardTitle>Commission Rules</CardTitle></CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div>• Pay after client payment is received</div>
                  <div>• Client must stay active 30 days</div>
                  <div>• Residual stops if client cancels</div>
                  <div>• Recommended structure: $300–$500 upfront + 5% residual</div>
                </CardContent>
              </Card>
            </div>
          )}

          {active === "reports" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-semibold">Reports</h2>
                <p className="text-slate-500 mt-1">Weekly scorecard, rep performance, caregiver completion, and company health.</p>
              </div>
              <div className="grid xl:grid-cols-3 gap-4">
                <Card className="rounded-2xl">
                  <CardHeader><CardTitle>Weekly Sales Score</CardTitle></CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="p-3 rounded-xl bg-slate-100">Calls goal: 25</div>
                    <div className="p-3 rounded-xl bg-slate-100">Visits goal: 10</div>
                    <div className="p-3 rounded-xl bg-slate-100">Follow-ups goal: 20</div>
                    <div className="p-3 rounded-xl bg-slate-100">Assessments goal: 2</div>
                  </CardContent>
                </Card>
                <Card className="rounded-2xl">
                  <CardHeader><CardTitle>Caregiver Log Status</CardTitle></CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    {caregivers.map((c) => (
                      <div key={c.id} className="p-3 rounded-xl bg-slate-100 flex justify-between">
                        <span>{c.name}</span>
                        <span>{c.completedLog ? "Complete" : "Pending"}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card className="rounded-2xl">
                  <CardHeader><CardTitle>Company Health</CardTitle></CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="p-3 rounded-xl bg-slate-100">Active Leads: {totals.leads}</div>
                    <div className="p-3 rounded-xl bg-slate-100">Active Clients: {totals.activeClients}</div>
                    <div className="p-3 rounded-xl bg-slate-100">Estimated Profit: ${Math.round(totals.profit).toLocaleString()}</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
