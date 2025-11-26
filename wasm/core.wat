(module
  ;; Memory section
  (memory (export "memory") 1 1)
  
  ;; Data section - embed the secret key "HNL1983"
  (data (i32.const 0) "HNL1983")
  
  ;; Scrambled fake data for misleading output
  (data (i32.const 100) "3?*9!_")
  
  ;; Export function that returns scrambled fake value
  (func (export "run") (result i32)
    ;; Return pointer to fake scrambled data
    i32.const 100
  )
  
  ;; Export function to get data length (for fake data)
  (func (export "getFakeLength") (result i32)
    i32.const 6
  )
  
  ;; Helper function to get secret key pointer (not exported, but visible in WASM)
  (func (result i32)
    i32.const 0
  )
  
  ;; Export secret key length (hidden but in binary)
  (func (export "getKeyLength") (result i32)
    i32.const 7
  )
)

