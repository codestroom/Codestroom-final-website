// Dinestroom Vision — Codestroom's own product for restaurants.
// Copy follows the product brief; keep claims to what the product actually does.

export const DINE = {
  name: 'Dinestroom',
  product: 'Dinestroom Vision',
  path: '/dinestroom',
  demo: '/contact?service=dinestroom',
  pitch:
    'Dinestroom Vision uses your restaurant’s existing CCTV cameras to watch tables, the door, the counter and the kitchen, and turns what they see into live status, alerts and reports.',
  runs: 'Runs on one computer at the restaurant. Open it from anywhere.',
};

// Table colours on the live floor plan
export const TABLE_STATES = {
  free: { label: 'Free', color: '#22c55e' },
  waiting: { label: 'Waiting for a waiter', color: '#f59e0b' },
  occupied: { label: 'Occupied', color: '#ef4444' },
  dishes: { label: 'Dishes left', color: '#9a5b34' },
};

export const STEPS = [
  { icon: 'camera', title: 'Connect your cameras', text: 'Auto-setup finds the cameras on your network. No typing addresses.' },
  { icon: 'pen', title: 'Draw your zones', text: 'Mark tables, door, counter, kitchen and restricted areas on each camera’s picture.' },
  { icon: 'bell', title: 'Get status, alerts & reports', text: 'A live floor plan, alerts on staff screens and WhatsApp, and reports in your inbox.' },
];

// Short highlights for the home teaser and services showcase
export const HIGHLIGHTS = [
  { icon: 'grid', title: 'Live floor plan', text: 'Every table: free, waiting, occupied or dishes left.' },
  { icon: 'bell', title: 'Raised-hand alerts', text: 'A guest raises a hand, the assigned waiter gets a WhatsApp.' },
  { icon: 'clock', title: 'Time to first visit', text: 'Spot tables nobody has visited, before the guest gets annoyed.' },
  { icon: 'users', title: 'Footfall & queues', text: 'People in per hour, busiest hour and billing-queue wait times.' },
  { icon: 'shield', title: 'Kitchen hygiene', text: 'Cap, gloves, apron and mask checks, and phone use in the kitchen.' },
  { icon: 'lock', title: 'After-hours security', text: 'Urgent alerts for anyone inside after closing.' },
];

export const FEATURE_GROUPS = [
  {
    id: 'tables',
    icon: 'grid',
    label: 'Tables & service',
    items: [
      { name: 'Table status', does: 'Knows which tables are free or occupied.', output: 'A live floor plan with each table in green (free), amber (waiting for a waiter), red (occupied) or brown (dishes left).' },
      { name: 'Guest count', does: 'Counts how many people sit at each table.', output: 'Guests per table, group size, and guests who sat down today.' },
      { name: 'Waiter visits', does: 'Notices when a waiter first comes to a table.', output: 'Time to first visit, and an alert for tables nobody has visited.' },
      { name: 'Raised hand / call waiter', does: 'Sees a guest raise a hand, or staff tap “Call waiter / Bill / Water”.', output: 'An alert on staff screens, with a WhatsApp message to the table’s assigned waiter if WhatsApp is set up.' },
      { name: 'Dishes left', does: 'Spots dishes left after guests leave, and ignores plates already laid out for the next guests.', output: 'A “clear this table” alert and a cleaning task.' },
      { name: 'Table turnover', does: 'Records how long groups sit and how fast tables are cleared.', output: 'Turns per table, average sitting time and table usage %.' },
      { name: 'Move or join tables', does: 'A group can be moved to another table, or tables joined for a big group.', output: 'Each group’s visit stays correct.' },
    ],
  },
  {
    id: 'footfall',
    icon: 'users',
    label: 'Footfall & counter',
    items: [
      { name: 'Footfall', does: 'Counts people walking in, once each, and leaves out staff.', output: 'People in per hour and per day, and the busiest hour.' },
      { name: 'Billing queue', does: 'Measures the queue length and how long customers wait.', output: 'The longest queue of the day, wait times and long-queue alerts.' },
      { name: 'Counter check', does: 'Notices when the counter is left with no staff, or a customer waits there unattended.', output: 'Counter visits and alerts.' },
      { name: 'Food pickup', does: 'Notices plates waiting too long at the kitchen pickup counter.', output: 'A “food waiting” alert.' },
    ],
  },
  {
    id: 'kitchen',
    icon: 'shield',
    label: 'Kitchen & hygiene',
    items: [
      { name: 'Safety gear', does: 'Checks for cap or hairnet, gloves, apron and mask in food-prep areas, once a safety-gear model is uploaded.', output: 'Hygiene incidents with a snapshot.' },
      { name: 'Phone use in the kitchen', does: 'Notices staff on a phone in the kitchen.', output: 'An incident with how long it lasted.' },
    ],
  },
  {
    id: 'security',
    icon: 'lock',
    label: 'Security',
    items: [
      { name: 'Restricted areas', does: 'Back door, store room or back kitchen: knows who may enter and when.', output: 'An alert for entries outside allowed hours or too many people inside, plus an entry log.' },
      { name: 'After hours', does: 'Notices anyone inside after closing.', output: 'An urgent alert.' },
      { name: 'Possible fight', does: 'Notices sudden aggressive movement between people.', output: 'A “check now” alert.' },
      { name: 'Number plates', does: 'Reads vehicle plates at a gate.', output: 'A log of each vehicle in and out.' },
      { name: 'Privacy', does: 'No face recognition, and people can be blurred in saved snapshots.', output: 'Evidence that shows what happened without showing who.' },
    ],
  },
  {
    id: 'cameras',
    icon: 'camera',
    label: 'Cameras',
    items: [
      { name: 'Auto-setup', does: 'Finds the cameras on the restaurant’s network.', output: 'Cameras added without typing addresses.' },
      { name: 'Zones', does: 'You draw tables, door, counter, kitchen and restricted areas on each camera’s picture.', output: 'Each camera knows what to watch.' },
      { name: 'Camera health', does: 'Checks every minute that each camera is sending pictures.', output: 'Uptime %, an offline alert and a repair ticket.' },
    ],
  },
  {
    id: 'accuracy',
    icon: 'check',
    label: 'Accuracy',
    items: [
      { name: 'Accuracy check', does: 'Staff note what each table really looks like, and the software compares that with the cameras.', output: 'Accuracy % per table and advice on what to change.' },
      { name: 'Self-check', does: 'Flags readings that are probably wrong every day, such as a table “occupied” for 5 hours, flickering tables or two cameras disagreeing.', output: 'A list of what to look at and how to fix it.' },
      { name: 'Training photos', does: 'Saves camera photos automatically during opening hours.', output: 'Photos to train better dish and kitchen models for that restaurant.' },
      { name: 'Photo review', does: 'A read-only key lets a reviewer check photos against what the camera decided.', output: 'Problems found without anyone at the restaurant.' },
    ],
  },
  {
    id: 'staff',
    icon: 'clock',
    label: 'Staff & operations',
    items: [
      { name: 'Tasks', does: 'Creates tasks by itself, such as clean a table or check an alert, and managers can add their own.', output: 'Who did what and how long it took.' },
      { name: 'Shifts & attendance', does: 'Staff clock in and out with their own PIN.', output: 'Hours worked, late arrivals, missed shifts and overtime.' },
      { name: 'Maintenance', does: 'Keeps a list of equipment and repair tickets.', output: 'Each repair with technician, cost and result.' },
      { name: 'Several floors', does: 'Each floor’s staff see only their own alerts and tasks.', output: 'Less noise for every team.' },
    ],
  },
  {
    id: 'reports',
    icon: 'chart',
    label: 'Reports & advice',
    items: [
      { name: 'Floor report', does: 'The day, week or month in numbers.', output: 'Footfall, groups, waiting times, alerts and charts.' },
      { name: 'Recommendations', does: 'Compares this week with last week.', output: 'Problems with their numbers and a suggested action, such as “first waiter visit is getting slower at lunch”.' },
      { name: 'Forecast', does: 'Predicts the next 7 days from the last 4 weeks.', output: 'Expected footfall, busy hours and staff needed.' },
      { name: 'Report files', does: 'PDF, Excel or CSV, downloaded or e-mailed on a schedule.', output: 'Daily, weekly or monthly reports in your inbox.' },
    ],
  },
  {
    id: 'access',
    icon: 'server',
    label: 'Access & safety',
    items: [
      { name: 'Desktop app and web', does: 'Use it at the restaurant or from anywhere through the secure relay.', output: 'The same screens wherever you are.' },
      { name: 'Roles', does: 'Owner, manager, waiter and kitchen.', output: 'Each person sees only what they need.' },
      { name: '2-step login', does: 'Remote logins need a 6-digit code from a phone app.', output: 'Your restaurant stays yours.' },
      { name: 'Updates & backups', does: 'Signed updates install themselves at night, or by hand. The database is backed up automatically.', output: 'Kept up to date and backed up without anyone remembering to.' },
    ],
  },
];

export const FEATURE_COUNT = FEATURE_GROUPS.reduce((n, g) => n + g.items.length, 0);

export const ROLES = [
  { icon: 'user', role: 'Owner', sees: 'Everything, from anywhere: reports, forecasts and alerts.' },
  { icon: 'chart', role: 'Manager', sees: 'The floor, staff tasks, shifts and recommendations.' },
  { icon: 'bell', role: 'Waiter', sees: 'Their tables, raised hands and “clear this table” tasks.' },
  { icon: 'shield', role: 'Kitchen', sees: 'Food-waiting alerts and their own hygiene tasks.' },
];
