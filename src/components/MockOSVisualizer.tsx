import React, { useEffect, useRef, useState } from 'react';

interface VirtualFile {
  name: string;
  type: 'text' | 'image';
  content: string;
  size: number;
}

type FileSystem = Record<string, VirtualFile>;

const HELP_LINES = [
  'Available commands:',
  '  touch <name> <text|image>   create a new file',
  '  cat <name>                  display file content',
  '  cat <name> <content>        write content to a file',
  '  ls                          list all files',
  '  rm <name>                   remove a file',
  '  cp <src> <dest>             copy a file',
  '  clear                       clear the terminal',
  '  help                        show this message',
];

const MockOSVisualizer: React.FC = () => {
  const [fs, setFs] = useState<FileSystem>({});
  const [command, setCommand] = useState('');
  const [output, setOutput] = useState<string[]>([
    'Mock OS v2.0 — a tiny in-memory file system.',
    "Type 'help' to see what it can do.",
    '',
  ]);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    outputRef.current?.scrollTo(0, outputRef.current.scrollHeight);
  }, [output]);

  const run = (input: string) => {
    const lines: string[] = [`$ ${input}`];
    const print = (...ls: string[]) => lines.push(...ls);
    const [cmd, ...args] = input.trim().split(/\s+/);

    switch (cmd.toLowerCase()) {
      case 'help':
        print(...HELP_LINES);
        break;

      case 'touch': {
        const [name, type] = args;
        if (!name || (type !== 'text' && type !== 'image')) {
          print('Usage: touch <name> <text|image>');
          break;
        }
        if (fs[name]) {
          print(`touch: file '${name}' already exists`);
          break;
        }
        setFs((prev) => ({ ...prev, [name]: { name, type, content: '', size: 0 } }));
        print(`Created ${type} file: ${name}`);
        break;
      }

      case 'cat': {
        const [name, ...rest] = args;
        if (!name) {
          print('Usage: cat <name> [content]');
          break;
        }
        const file = fs[name];
        if (!file) {
          print(`cat: ${name}: no such file`);
          break;
        }
        if (rest.length === 0) {
          print(`${name} (${file.type}, ${file.size} bytes)`);
          if (!file.content) {
            print('(empty)');
          } else if (file.type === 'image') {
            // Render as a square-ish pixel grid; pad the last row if needed
            const side = Math.max(1, Math.ceil(Math.sqrt(file.content.length)));
            for (let i = 0; i < file.content.length; i += side) {
              print(file.content.slice(i, i + side).split('').join(' '));
            }
          } else {
            print(file.content);
          }
        } else {
          const content = rest.join(' ');
          if (file.type === 'image' && !/^[0-9X]+$/.test(content)) {
            print('cat: image files accept digits and X only (pixel data)');
            break;
          }
          setFs((prev) => ({ ...prev, [name]: { ...prev[name], content, size: content.length } }));
          print(`Wrote ${content.length} bytes to ${name}`);
        }
        break;
      }

      case 'ls': {
        const files = Object.values(fs);
        if (files.length === 0) {
          print('(no files)');
          break;
        }
        files.forEach((f) => print(`${f.name.padEnd(20)} ${f.type.padEnd(6)} ${f.size} bytes`));
        break;
      }

      case 'rm': {
        const [name] = args;
        if (!name) {
          print('Usage: rm <name>');
          break;
        }
        if (!fs[name]) {
          print(`rm: ${name}: no such file`);
          break;
        }
        setFs((prev) => {
          const next = { ...prev };
          delete next[name];
          return next;
        });
        print(`Removed: ${name}`);
        break;
      }

      case 'cp': {
        const [src, dest] = args;
        if (!src || !dest) {
          print('Usage: cp <src> <dest>');
          break;
        }
        if (!fs[src]) {
          print(`cp: ${src}: no such file`);
          break;
        }
        if (fs[dest]) {
          print(`cp: ${dest}: already exists`);
          break;
        }
        setFs((prev) => ({ ...prev, [dest]: { ...prev[src], name: dest } }));
        print(`Copied ${src} -> ${dest}`);
        break;
      }

      case 'clear':
        setOutput([]);
        return;

      default:
        print(`Unknown command: ${cmd}. Type 'help' for options.`);
    }

    setOutput((prev) => [...prev, ...lines]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim()) return;
    run(command);
    setCommand('');
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12">
      <header className="mb-10">
        <p className="font-mono text-sm text-mist mb-2">
          <span className="text-accent">~</span>/demos <span className="text-gray-600">$</span> ./mock-os
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Mock OS File System</h1>
        <p className="text-mist max-w-2xl">
          A tiny in-memory file system with text and pixel-grid image files, modeled after an
          operating systems assignment.
        </p>
      </header>

      <div
        className="bg-panel border border-edge rounded-xl overflow-hidden"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="px-5 py-3 border-b border-edge flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-accent/70" />
          <span className="ml-3 font-mono text-sm text-mist">mock-os — {Object.keys(fs).length} file(s)</span>
        </div>

        <div
          ref={outputRef}
          className="h-[420px] overflow-y-auto p-5 font-mono text-sm text-gray-300 leading-relaxed whitespace-pre-wrap"
        >
          {output.map((line, i) => (
            <div key={i} className={line.startsWith('$') ? 'text-accent' : undefined}>
              {line || '\u00A0'}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 px-5 py-3 border-t border-edge">
          <span className="font-mono text-sm text-accent shrink-0">$</span>
          <input
            ref={inputRef}
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            className="flex-1 bg-transparent font-mono text-sm text-white outline-none placeholder-gray-600"
            placeholder="try: touch notes text"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
          <button
            type="submit"
            className="font-mono text-xs px-3 py-1.5 rounded-md border border-accent/40 text-accent hover:bg-accent-dim transition-colors"
          >
            run
          </button>
        </form>
      </div>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <div className="bg-panel border border-edge rounded-xl p-5">
          <h2 className="font-mono text-accent text-sm mb-3">Try this</h2>
          <ol className="space-y-2 font-mono text-xs text-mist">
            <li>touch notes text</li>
            <li>cat notes hello world</li>
            <li>touch pic image</li>
            <li>cat pic 1X11X11X1</li>
            <li>cat pic</li>
          </ol>
        </div>
        <div className="bg-panel border border-edge rounded-xl p-5">
          <h2 className="font-mono text-accent text-sm mb-3">Under the hood</h2>
          <p className="text-sm text-mist leading-relaxed">
            Files live in a plain object keyed by name. Image files store pixel data as digits and
            X characters, rendered as a square grid on read.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MockOSVisualizer;
