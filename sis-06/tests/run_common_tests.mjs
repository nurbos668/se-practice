import { validateRequest } from '../code/validation.js';
import { decideSeatRequest } from '../code/logic.js';
const cases = [
 ['T1',{requestCode:'REQ01',seatsRequested:2,seatsAvailable:4,previousRequestCodes:[]},'Accepted'],
 ['T2',{requestCode:'REQ02',seatsRequested:1,seatsAvailable:1,previousRequestCodes:[]},'Accepted'],
 ['T3',{requestCode:'REQ03',seatsRequested:4,seatsAvailable:4,previousRequestCodes:[]},'Accepted'],
 ['T4',{requestCode:'REQ04',seatsRequested:4,seatsAvailable:3,previousRequestCodes:[]},'Not enough seats'],
 ['T5',{requestCode:'REQ05',seatsRequested:0,seatsAvailable:4,previousRequestCodes:[]},'Choose 1–4 seats'],
 ['T6',{requestCode:'TOOLONG09',seatsRequested:1,seatsAvailable:4,previousRequestCodes:[]},'Invalid request code'],
 ['T7',{requestCode:'REQ07',seatsRequested:1,seatsAvailable:4,previousRequestCodes:['REQ07']},'Duplicate request'],
 ['T8',{requestCode:'REQ08',seatsRequested:1,seatsAvailable:NaN,previousRequestCodes:[]},'Invalid capacity'],
];
for(const [id,x,expected] of cases){const error=validateRequest(x);const actual=error??decideSeatRequest(x);console.log(`${id}\t${actual}\t${actual===expected?'PASS':'FAIL'}`)}
