import React, { useState, useRef, useEffect } from 'react';

type Theme = 'default' | 'hacker' | 'retro';

const COMMAND_NAMES = [
  'help', 'ls', 'cd', 'cat', 'touch', 'rm', 'mkdir', 'pwd', 'echo', 'date', 'theme', 'clear',
];

const themeStyles: Record<Theme, {
  terminal: string;
  header: string;
  text: string;
  accent: string;
  prompt: string;
  border: string;
}> = {
  default: {
    terminal: 'bg-panel',
    header: 'bg-white/[0.03]',
    text: 'text-gray-300',
    accent: 'text-accent',
    prompt: 'text-gray-500',
    border: 'border-edge',
  },
  hacker: {
    terminal: 'bg-black',
    header: 'bg-[#0a0a0a]',
    text: 'text-green-400',
    accent: 'text-green-500',
    prompt: 'text-green-700',
    border: 'border-green-900',
  },
  retro: {
    terminal: 'bg-[#1a1a3a]',
    header: 'bg-[#252550]',
    text: 'text-amber-300',
    accent: 'text-amber-400',
    prompt: 'text-amber-600',
    border: 'border-indigo-900',
  },
};

const fileTree: Record<string, { name: string; dir: boolean }[]> = {
  '/home/user': [
    { name: 'Documents/', dir: true },
    { name: 'Pictures/', dir: true },
    { name: 'Downloads/', dir: true },
    { name: 'example.txt', dir: false },
    { name: 'README.md', dir: false },
  ],
  '/home/user/Documents': [
    { name: 'resume.pdf', dir: false },
    { name: 'notes.txt', dir: false },
    { name: 'Projects/', dir: true },
  ],
  '/home/user/Pictures': [
    { name: 'vacation.jpg', dir: false },
    { name: 'profile.png', dir: false },
  ],
  '/home/user/Downloads': [{ name: 'software.zip', dir: false }],
};

const fileContents: Record<string, string> = {
  'example.txt':
    'This is an example text file.\nIt contains multiple lines of text.\nUse cat to view file contents.',
  'README.md': '# Project README\n\nThis is a markdown file with project documentation.',
  'notes.txt':
    'Important notes:\n1. Complete the project by Friday\n2. Schedule meeting with team\n3. Update documentation',
};

interface Line {
  text: string;
  kind: 'prompt' | 'output' | 'error' | 'dir' | 'file';
}

const CommandLine: React.FC = () => {
  const [lines, setLines] = useState<Line[]>([
    { text: 'Welcome to the browser CLI.', kind: 'output' },
    { text: "Type 'help' for available commands. Try 'theme hacker' for a different look.", kind: 'output' },
    { text: '', kind: 'output' },
  ]);
  const [command, setCommand] = useState('');
  const [cwd, setCwd] = useState('/home/user');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [theme, setTheme] = useState<Theme>('default');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const style = themeStyles[theme];

  useEffect(() => {
    scrollRef.current?.scrollTo(0, scrollRef.current.scrollHeight);
  }, [lines]);

  const execute = (input: string): Line[] => {
    const [cmd, ...rest] = input.trim().split(/\s+/);
    const args = rest.join(' ');
    const out = (text: string): Line => ({ text, kind: 'output' });
    const err = (text: string): Line => ({ text, kind: 'error' });

    switch (cmd) {
      case 'help':
        return [
          out('Available commands:'),
          out('  ls       list directory contents'),
          out('  cd       change directory (cd .., cd Documents)'),
          out('  cat      view file contents'),
          out('  pwd      print working directory'),
          out('  touch    create a file'),
          out('  rm       remove a file'),
          out('  mkdir    create a directory'),
          out('  echo     print text'),
          out('  date     current date and time'),
          out('  theme    change theme (default, hacker, retro)'),
          out('  clear    clear the terminal'),
        ];

      case 'ls': {
        const path = args ? `${cwd}/${args}`.replace(/\/+/g, '/') : cwd;
        const contents = fileTree[path];
        if (!contents) return [err(`ls: cannot access '${args}': No such file or directory`)];
        return contents.map((item) => ({ text: item.name, kind: item.dir ? 'dir' : 'file' }));
      }

      case 'cd': {
        if (!args) return [out(cwd)];
        if (args === '..') {
          const parts = cwd.split('/').filter(Boolean);
          if (parts.length > 2) {
            parts.pop();
            setCwd('/' + parts.join('/'));
          }
          return [];
        }
        const target = `${cwd}/${args}`.replace(/\/+/g, '/');
        if (fileTree[target]) {
          setCwd(target);
          return [];
        }
        return [err(`cd: ${args}: No such directory`)];
      }

      case 'cat': {
        if (!args) return [err('Usage: cat <filename>')];
        const content = fileContents[args];
        if (!content) return [err(`cat: ${args}: No such file`)];
        return content.split('\n').map(out);
      }

      case 'touch':
        return args ? [out(`Created file: ${args}`)] : [err('Usage: touch <filename>')];
      case 'rm':
        return args ? [out(`Removed file: ${args}`)] : [err('Usage: rm <filename>')];
      case 'mkdir':
        return args ? [out(`Created directory: ${args}`)] : [err('Usage: mkdir <directory>')];
      case 'pwd':
        return [out(cwd)];
      case 'echo':
        return [out(args)];
      case 'date':
        return [out(new Date().toString())];

      case 'theme':
        if (args === 'default' || args === 'hacker' || args === 'retro') {
          setTheme(args);
          return [out(`Theme changed to ${args}`)];
        }
        return [err('Usage: theme <default|hacker|retro>')];

      case 'clear':
        setLines([]);
        return [];

      default:
        return [err(`Command not found: ${cmd}. Type 'help' for available commands.`)];
    }
  };

  const handleCommand = () => {
    if (!command.trim()) return;
    setCommandHistory((prev) => [...prev, command]);
    setHistoryIndex(-1);

    if (command.trim() === 'clear') {
      setLines([]);
    } else {
      setLines((prev) => [
        ...prev,
        { text: `${cwd} $ ${command}`, kind: 'prompt' },
        ...execute(command),
      ]);
    }
    setCommand('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const next = Math.min(historyIndex + 1, commandHistory.length - 1);
        setHistoryIndex(next);
        setCommand(commandHistory[commandHistory.length - 1 - next]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const next = historyIndex - 1;
        setHistoryIndex(next);
        setCommand(commandHistory[commandHistory.length - 1 - next]);
      } else {
        setHistoryIndex(-1);
        setCommand('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const input = command.trim();
      if (input) {
        const matches = COMMAND_NAMES.filter((c) => c.startsWith(input));
        if (matches.length === 1) setCommand(matches[0] + ' ');
      }
    }
  };

  const lineClass = (line: Line) => {
    switch (line.kind) {
      case 'prompt':
        return style.accent;
      case 'error':
        return 'text-red-400';
      case 'dir':
        return theme === 'default' ? 'text-blue-400' : style.accent;
      case 'file':
        return style.text;
      default:
        return style.text;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12">
      <header className="mb-10">
        <p className="font-mono text-sm text-mist mb-2">
          <span className="text-accent">~</span>/demos <span className="text-gray-600">$</span> bash
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Command Line</h1>
        <p className="text-mist max-w-2xl">
          A Unix-like terminal with a virtual file system. Tab completes commands, arrow keys
          browse history.
        </p>
      </header>

      <div
        className={`${style.terminal} border ${style.border} rounded-xl overflow-hidden transition-colors duration-300`}
        onClick={() => inputRef.current?.focus()}
      >
        <div className={`${style.header} px-5 py-3 border-b ${style.border} flex items-center gap-2`}>
          <button
            className="w-3 h-3 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors"
            aria-label="Clear terminal"
            title="Clear terminal"
            onClick={(e) => {
              e.stopPropagation();
              setLines([]);
            }}
          />
          <button
            className="w-3 h-3 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-colors"
            aria-label="Cycle theme"
            title="Cycle theme"
            onClick={(e) => {
              e.stopPropagation();
              setTheme(theme === 'default' ? 'hacker' : theme === 'hacker' ? 'retro' : 'default');
            }}
          />
          <span className="w-3 h-3 rounded-full bg-accent/70" />
          <span className={`ml-3 font-mono text-sm ${style.text}`}>martin@browser:~</span>
        </div>

        <div
          ref={scrollRef}
          className="h-[440px] overflow-y-auto p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap"
        >
          {lines.map((line, i) => (
            <div key={i} className={lineClass(line)}>
              {line.text || '\u00A0'}
            </div>
          ))}
        </div>

        <div className={`flex items-center gap-2 px-5 py-3 border-t ${style.border}`}>
          <span className="font-mono text-sm shrink-0">
            <span className={style.accent}>{cwd}</span>
            <span className={style.prompt}> $</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`flex-1 bg-transparent font-mono text-sm outline-none ${style.text}`}
            autoFocus
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal input"
          />
        </div>
      </div>

      <div className="mt-6 bg-panel border border-edge rounded-xl p-5">
        <h2 className="font-mono text-accent text-sm mb-3">Quick reference</h2>
        <div className="flex flex-wrap gap-2">
          {COMMAND_NAMES.map((cmd) => (
            <button
              key={cmd}
              className="chip hover:border-accent/50 hover:text-accent transition-colors cursor-pointer"
              onClick={() => {
                setCommand(cmd + ' ');
                inputRef.current?.focus();
              }}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommandLine;
