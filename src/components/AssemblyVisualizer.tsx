import React, { useState } from 'react';

interface AssemblyExample {
  title: string;
  description: string;
  code: string;
  explanation: string[];
}

const examples: Record<string, AssemblyExample> = {
  dot: {
    title: 'Dot Product',
    description: 'Assembly implementation of a dot product between two arrays.',
    code: `.global dot
dot:
  ; uint16_t dot(uint8_t *a, uint8_t *b, byte length)
  push r28
  push r29
  movw r28, r24  ; array a pointer -> Y register
  movw r30, r22  ; array b pointer -> Z register
  mov r18, r20   ; copy length to r18
  clr r24        ; clear result registers
  clr r25
dot_loop:
  tst r18        ; length == 0?
  breq dot_done
  ld r19, Y+     ; load a[i], post-increment
  ld r20, Z+     ; load b[i], post-increment
  mul r19, r20   ; multiply values
  add r24, r0    ; add low byte to result
  adc r25, r1    ; add high byte with carry
  dec r18
  rjmp dot_loop
dot_done:
  pop r29
  pop r28
  ret`,
    explanation: [
      'Takes two arrays (a, b) and their length as parameters',
      'Uses Y and Z registers as array pointers',
      'Implements the dot product: Σ a[i] · b[i]',
      'Handles 8-bit values producing a 16-bit result',
      'Uses the hardware multiply instruction',
      'Preserves callee-saved registers with push/pop',
    ],
  },
  global: {
    title: 'Global Variables',
    description: 'Reading and writing global variables from assembly.',
    code: `.global updateGlobal
updateGlobal:
  ; void updateGlobal(byte a)
  sts globalVar, r24  ; store value to global
  ret

.global getGlobal
getGlobal:
  ; uint8_t getGlobal()
  lds r24, globalVar  ; load global into return register
  ret`,
    explanation: [
      'Global variable access with sts / lds',
      'Parameter passing in r24',
      'Return value handling',
      'Memory-mapped variables',
      'Direct memory operations',
    ],
  },
  cString: {
    title: 'C-String Length',
    description: 'strlen for null-terminated strings, in assembly.',
    code: `.global cStringLength
cStringLength:
  ; uint8_t cStringLength(const char aString[])
  movw r30, r24   ; string pointer -> Z
  clr r24         ; clear length counter
length_loop:
  ld r18, Z+      ; load character, post-increment
  tst r18         ; null terminator?
  breq done
  inc r24         ; increment length
  rjmp length_loop
done:
  ret`,
    explanation: [
      'Takes a pointer to a null-terminated string',
      'Uses the Z register for traversal',
      'Counts characters until the null terminator',
      'Demonstrates pointer arithmetic',
      'Simple loop structure with a branch exit',
    ],
  },
};

const registerNotes = [
  { name: 'r24-r25', role: 'Parameters / return values' },
  { name: 'Y (r28:r29)', role: 'Data pointer' },
  { name: 'Z (r30:r31)', role: 'Data pointer' },
  { name: 'r0:r1', role: 'Multiplication result' },
];

const instructionNotes = [
  { name: 'lds / sts', role: 'Load / store to memory' },
  { name: 'mul', role: 'Hardware multiplication' },
  { name: 'push / pop', role: 'Stack operations' },
  { name: 'breq / brne', role: 'Conditional branches' },
];

const AssemblyVisualizer: React.FC = () => {
  const [selected, setSelected] = useState<string>('dot');
  const example = examples[selected];

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
      <header className="mb-10">
        <p className="font-mono text-sm text-mist mb-2">
          <span className="text-accent">~</span>/demos <span className="text-gray-600">$</span> avr-gcc
          -S examples.c
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Assembly Visualizer</h1>
        <p className="text-mist max-w-2xl">
          AVR assembly implementations from my embedded systems coursework, annotated line by line.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-6">
        {Object.entries(examples).map(([key, ex]) => (
          <button
            key={key}
            onClick={() => setSelected(key)}
            className={`px-4 py-2 rounded-lg font-mono text-sm transition-colors ${
              selected === key
                ? 'bg-accent text-ink font-semibold'
                : 'bg-panel border border-edge text-mist hover:border-accent/50 hover:text-accent'
            }`}
          >
            {ex.title}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <section className="bg-panel border border-edge rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-edge flex items-center justify-between">
            <span className="font-mono text-sm text-white">{example.title.toLowerCase().replace(/\s+/g, '_')}.S</span>
            <span className="font-mono text-xs text-gray-500">AVR</span>
          </div>
          <pre className="p-5 overflow-x-auto font-mono text-[13px] leading-relaxed text-gray-300">
            <code>{example.code}</code>
          </pre>
        </section>

        <section className="bg-panel border border-edge rounded-xl p-6">
          <h2 className="font-mono text-accent mb-2">How it works</h2>
          <p className="text-sm text-mist mb-5">{example.description}</p>
          <ul className="space-y-3">
            {example.explanation.map((line) => (
              <li key={line} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
                <span className="text-accent shrink-0 mt-0.5">→</span>
                {line}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <section className="bg-panel border border-edge rounded-xl p-6">
          <h2 className="font-mono text-accent mb-4">Register usage</h2>
          <ul className="space-y-2.5">
            {registerNotes.map((r) => (
              <li key={r.name} className="flex items-baseline gap-3 text-sm">
                <code className="chip shrink-0">{r.name}</code>
                <span className="text-mist">{r.role}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className="bg-panel border border-edge rounded-xl p-6">
          <h2 className="font-mono text-accent mb-4">Common instructions</h2>
          <ul className="space-y-2.5">
            {instructionNotes.map((r) => (
              <li key={r.name} className="flex items-baseline gap-3 text-sm">
                <code className="chip shrink-0">{r.name}</code>
                <span className="text-mist">{r.role}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default AssemblyVisualizer;
