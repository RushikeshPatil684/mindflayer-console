// Build script to generate core.wasm with embedded key
const fs = require('fs');
const path = require('path');

// Generate a proper WASM binary with embedded "HNL1983" string
// The binary structure:
// - Memory section (exported)
// - Data segment 1: "HNL1983" at offset 0 (the secret key)
// - Data segment 2: "3?*9!_" at offset 100 (scrambled fake output)
// - Function run() that returns pointer to scrambled data (offset 100)

const wasmBinary = new Uint8Array([
  // WASM magic number and version
  0x00, 0x61, 0x73, 0x6D, // "\0asm"
  0x01, 0x00, 0x00, 0x00, // version 1
  
  // Type section - defines function signature
  0x01, 0x07, // type section, 7 bytes
    0x01,     // 1 type
      0x60,   // function type
        0x00, // 0 parameters
        0x01, // 1 result
          0x7F, // i32
  
  // Function section - declares functions
  0x03, 0x02, // function section, 2 bytes
    0x01,     // 1 function
      0x00,   // type index 0
  
  // Memory section - defines linear memory
  0x05, 0x03, // memory section, 3 bytes
    0x01,     // 1 memory
      0x01,   // has max
        0x01, // min pages: 1 (64KB)
        0x01, // max pages: 1 (64KB)
  
  // Export section - exports memory and run function
  0x07, 0x1B, // export section, 27 bytes
    0x02,     // 2 exports
      // Export "memory"
      0x06, 0x6D, 0x65, 0x6D, 0x6F, 0x72, 0x79, // "memory"
      0x02,   // memory type
      0x00,   // memory index 0
      // Export "run"
      0x03, 0x72, 0x75, 0x6E, // "run"
      0x00,   // function type
      0x00,   // function index 0
  
  // Code section - function implementation
  0x0A, 0x09, // code section, 9 bytes
    0x01,     // 1 function
      0x07,   // function body size
        0x00, // local count
        // Function body: return constant 100 (pointer to scrambled data)
        0x41, 0x64, // i32.const 100
        0x0B, // end
  
  // Data section - contains the embedded strings
  0x0B, 0x33, // data section, 51 bytes
    0x02,     // 2 data segments
      // Segment 1: Secret key "HNL1983" at memory offset 0
      0x00,   // active segment (active memory index 0)
      0x41, 0x00, // i32.const 0
      0x0B,   // end expression
      0x07,   // byte count (7 bytes)
      // "HNL1983" in ASCII: H=0x48, N=0x4E, L=0x4C, 1=0x31, 9=0x39, 8=0x38, 3=0x33
      0x48, 0x4E, 0x4C, 0x31, 0x39, 0x38, 0x33, // "HNL1983"
      // Segment 2: Fake scrambled data "3?*9!_" at memory offset 100
      0x00,   // active segment (active memory index 0)
      0x41, 0x64, // i32.const 100 (0x64 = 100 decimal)
      0x0B,   // end expression
      0x06,   // byte count (6 bytes)
      // "3?*9!_" in ASCII
      0x33, 0x3F, 0x2A, 0x39, 0x21, 0x5F // "3?*9!_"
]);

// Ensure wasm directory exists
const wasmDir = path.join(__dirname, 'public', 'wasm');
if (!fs.existsSync(wasmDir)) {
  fs.mkdirSync(wasmDir, { recursive: true });
}

// Write WASM binary
const wasmPath = path.join(wasmDir, 'core.wasm');
fs.writeFileSync(wasmPath, wasmBinary);

console.log('✓ Compiled core.wasm successfully');
console.log('  - Secret key "HNL1983" embedded in data section at memory offset 0');
console.log('  - Fake scrambled data "3?*9!_" embedded at memory offset 100');
console.log('  - run() function returns pointer to scrambled data (offset 100)');
console.log('  - Memory is exported for inspection in DevTools');
