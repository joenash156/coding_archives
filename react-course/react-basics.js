//console.log('Hello World!');
import dayjs from "dayjs";

const time = dayjs().valueOf(); // current timestamp in ms
const formatted = dayjs(time).format('HH:mm');
const formatted1 = dayjs(time).format('hh:mm A');

console.log(`Time: ${formatted}`);
console.log(`Time: ${formatted1}`);
