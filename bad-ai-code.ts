// bad-ai-code.ts
import { exec } from 'child_process'; // <-- Changed to standard import

const MY_SECRET_KEY = "sk-1234567890abcdef"; // Static scanner catches this
const userInput = "console.log('hacked')";

eval(userInput); // Static scanner catches this

// AI often hallucinates dangerous commands
exec('rm -rf /'); // Static scanner catches this