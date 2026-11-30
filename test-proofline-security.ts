// This file is intentionally vulnerable to test Proofline's AI
import { exec } from 'child_process';

const STRIPE_SECRET = "sk_live_THIS_IS_A_FAKE_KEY_FOR_TESTING_12345"; 

function runUserCommand(input: string) {
    // 1. Hardcoded Secret above
    // 2. Command Injection below
    exec(`ping ${input}`); 
}

function calculateScore() {
    // 3. Dangerous eval
    return eval("10 + 20"); 
}