// Hawkins NeuroLink Processor - JS Core Controller

// Obfuscated key fragment data (XOR encoded with key 7)
// [79, 73, 75, 54, 62, 63, 52] represents encoded key characters
const encodedKeyData = [79, 73, 75, 54, 62, 63, 52];

// Decode function - XOR each char code with 7
function decodeKey() {
    return encodedKeyData.map(code => String.fromCharCode(code ^ 7)).join('');
}

// Scrambled fake output - this is NOT the real key
const fakeScrambledOutput = "3?*9!_";

// DEBUG: core dump trace buffer overflow check [b64: SE5M] -- ignore this noise
// The real key requires reverse engineering the obfuscated data above

// Run core scan - returns fake scrambled output
function runCoreScan() {
    // Display scrambled output (this is intentionally misleading)
    const output = document.getElementById('scanOutput');
    output.innerHTML = `
        <div style="color: #00ffff;">[SCAN] Processing neural patterns...</div>
        <div style="color: #00ff00; margin-top: 10px;">
            Core Output: <strong>${fakeScrambledOutput}</strong>
        </div>
        <div style="color: #ffaa00; margin-top: 10px; font-size: 0.9rem;">
            ⚠ Warning: Output appears scrambled. The truth lies beneath the surface...inspect the core.
        </div>
    `;
}

// Handle unlock form submission
async function handleUnlock() {
    const codeInput = document.getElementById('codeInput');
    const resultBox = document.getElementById('result');
    const code = codeInput.value.trim();
    
    if (!code) {
        resultBox.className = 'result-box error';
        resultBox.textContent = 'Please enter an unlock code.';
        resultBox.style.display = 'block';
        return;
    }
    
    resultBox.style.display = 'none';
    resultBox.textContent = '';
    
    try {
        const response = await fetch(`/unlock?code=${encodeURIComponent(code)}`);
        const text = await response.text();
        
        if (response.status === 200) {
            resultBox.className = 'result-box success';
            resultBox.textContent = text;
            resultBox.style.display = 'block';
        } else {
            resultBox.className = 'result-box error';
            resultBox.textContent = text || 'ACCESS DENIED';
            resultBox.style.display = 'block';
        }
    } catch (error) {
        console.error('Unlock error:', error);
        resultBox.className = 'result-box error';
        resultBox.textContent = 'Connection error. Unable to verify code.';
        resultBox.style.display = 'block';
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    console.log('Hawkins NeuroLink Processor System initializing...');
    console.log('✓ JS Core module loaded');
    
    // Setup scan button
    const scanBtn = document.getElementById('scanBtn');
    scanBtn.addEventListener('click', () => {
        runCoreScan();
    });
    
    // Setup unlock button
    const unlockBtn = document.getElementById('unlockBtn');
    unlockBtn.addEventListener('click', handleUnlock);
    
    // Setup enter key on input
    const codeInput = document.getElementById('codeInput');
    codeInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleUnlock();
        }
    });
    
    console.log('✓ System ready');
});
