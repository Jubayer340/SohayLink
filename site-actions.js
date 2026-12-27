export const helpers = [
  {id: "rahim-mirpur", name: "Rahim Uddin", area: "Mirpur", skills: ["groceries", "medicine pickup"], availability: "weekday evenings", note: "Can carry weekly shopping and collect medicine from nearby pharmacies"},
  {id: "sharmin-uttara", name: "Sharmin Akter", area: "Uttara", skills: ["study support", "phone and forms"], availability: "weekend mornings", note: "Helps students plan study time and helps families complete online forms"},
  {id: "tanvir-dhanmondi", name: "Tanvir Hasan", area: "Dhanmondi", skills: ["home repair", "groceries"], availability: "Friday and Saturday", note: "Can help with small home repairs and heavy shopping"},
  {id: "nasrin-chattogram", name: "Nasrin Sultana", area: "Chattogram", skills: ["elder companionship", "medicine pickup"], availability: "most afternoons", note: "Spends time with older neighbours and helps them reach local services"},
  {id: "arif-khulna", name: "Arif Chowdhury", area: "Khulna", skills: ["phone and forms", "study support"], availability: "weekday afternoons", note: "Explains phone settings and public service forms in plain words"},
  {id: "farhana-sylhet", name: "Farhana Rahman", area: "Sylhet", skills: ["groceries", "elder companionship"], availability: "Sunday to Thursday", note: "Helps with market trips and regular check in visits for older people"}
];
const KEY = "sohaylink-requests";
function readRequests() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } }
function writeRequests(list) { localStorage.setItem(KEY, JSON.stringify(list)); }
export function searchHelpers({category = "", area = "", need = ""} = {}) {
  const words = String(need).toLowerCase().split(/\W+/).filter(Boolean);
  const found = helpers.filter(h => (!category || h.skills.includes(category)) && (!area || h.area === area) && (!words.length || words.some(w => JSON.stringify(h).toLowerCase().includes(w))));
  return {ok: true, count: found.length, helpers: found, note: "Sample demo listings only"};
}
export function saveRequest({helperId, name, contact, message}) {
  const helper = helpers.find(h => h.id === helperId);
  if (!helper) return {ok: false, reason: "Choose a helper from the search results"};
  if (!name || !contact || !message) return {ok: false, reason: "Name and contact and message are required"};
  const request = {id: "SL" + Date.now().toString(36).toUpperCase(), helperId, helperName: helper.name, area: helper.area, name, contact, message, status: "draft saved in this browser"};
  const list = readRequests(); list.push(request); writeRequests(list);
  return {ok: true, request, nextStep: "Review the request before sharing it outside this browser"};
}
export function listRequests() { return readRequests(); }
export function submitRequest({requestId}) {
  const list = readRequests(); const request = list.find(r => r.id === requestId);
  if (!request) return {ok: false, reason: "No saved request has that id"};
  request.status = "marked ready to share by the user"; writeRequests(list);
  return {ok: true, request, note: "This demo does not send contact details to the helper"};
}
export function cancelRequest({requestId}) {
  const list = readRequests(); const before = list.length;
  writeRequests(list.filter(r => r.id !== requestId));
  return {ok: true, cancelled: before !== listRequests().length, requestId};
}
const schema = (properties, required = []) => ({type: "object", properties, required, additionalProperties: false});
export const actions = [
  {name: "search_helpers", description: "Search sample community helpers by kind of help and area and words about the need", effect: "read", inputSchema: schema({category: {type: "string"}, area: {type: "string"}, need: {type: "string"}}), execute: searchHelpers},
  {name: "save_help_request", description: "Save a draft help request in this browser without sending it", effect: "write", inputSchema: schema({helperId: {type: "string"}, name: {type: "string"}, contact: {type: "string"}, message: {type: "string"}}, ["helperId", "name", "contact", "message"]), execute: saveRequest},
  {name: "list_help_requests", description: "List help requests saved in this browser", effect: "read", inputSchema: schema({}), execute: () => ({ok: true, requests: listRequests()})},
  {name: "submit_help_request", description: "Mark a saved request ready to share after the user approves the exact request", effect: "irreversible", inputSchema: schema({requestId: {type: "string"}}, ["requestId"]), execute: submitRequest},
  {name: "cancel_help_request", description: "Cancel and remove a saved help request from this browser", effect: "write", inputSchema: schema({requestId: {type: "string"}}, ["requestId"]), execute: cancelRequest}
];
export function registerActions(registry) { actions.forEach(action => registry.register(action)); }
