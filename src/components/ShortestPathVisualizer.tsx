import React, { useState, useEffect, useRef, useCallback } from 'react';
import './ShortestPathVisualizer.css';

const ROWS = 20;
const COLS = 40;
const START = { row: 10, col: 8 };
const FINISH = { row: 10, col: 31 };

class GridNode {
  row: number;
  col: number;
  isStart: boolean;
  isFinish: boolean;
  isWall = false;
  isVisited = false;
  distance = Infinity;
  previousNode: GridNode | null = null;
  f = 0;
  g = 0;
  h = 0;

  constructor(row: number, col: number) {
    this.row = row;
    this.col = col;
    this.isStart = row === START.row && col === START.col;
    this.isFinish = row === FINISH.row && col === FINISH.col;
  }
}

const createGrid = (): GridNode[][] =>
  Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLS }, (_, c) => new GridNode(r, c)));

const getNeighbors = (node: GridNode, grid: GridNode[][]) => {
  const { row, col } = node;
  const neighbors: GridNode[] = [];
  if (row > 0) neighbors.push(grid[row - 1][col]);
  if (row < ROWS - 1) neighbors.push(grid[row + 1][col]);
  if (col > 0) neighbors.push(grid[row][col - 1]);
  if (col < COLS - 1) neighbors.push(grid[row][col + 1]);
  return neighbors.filter((n) => !n.isWall);
};

const heuristic = (a: GridNode, b: GridNode) =>
  Math.abs(a.row - b.row) + Math.abs(a.col - b.col);

// Each algorithm returns visited nodes in visit order; path is rebuilt from previousNode links.
const algorithms: Record<string, (grid: GridNode[][], start: GridNode, finish: GridNode) => GridNode[]> = {
  dijkstra: (grid, start, finish) => {
    const visited: GridNode[] = [];
    start.distance = 0;
    const unvisited = grid.flat();
    while (unvisited.length) {
      unvisited.sort((a, b) => a.distance - b.distance);
      const closest = unvisited.shift()!;
      if (closest.isWall) continue;
      if (closest.distance === Infinity) break;
      closest.isVisited = true;
      visited.push(closest);
      if (closest === finish) return visited;
      for (const neighbor of getNeighbors(closest, grid)) {
        const alt = closest.distance + 1;
        if (alt < neighbor.distance) {
          neighbor.distance = alt;
          neighbor.previousNode = closest;
        }
      }
    }
    return visited;
  },

  astar: (grid, start, finish) => {
    const visited: GridNode[] = [];
    const openSet: GridNode[] = [start];
    const closedSet = new Set<GridNode>();
    start.g = 0;
    start.h = heuristic(start, finish);
    start.f = start.h;

    while (openSet.length > 0) {
      let lowest = 0;
      for (let i = 1; i < openSet.length; i++) {
        if (openSet[i].f < openSet[lowest].f) lowest = i;
      }
      const current = openSet[lowest];
      if (current === finish) {
        visited.push(current);
        return visited;
      }
      openSet.splice(lowest, 1);
      closedSet.add(current);
      current.isVisited = true;
      visited.push(current);

      for (const neighbor of getNeighbors(current, grid)) {
        if (closedSet.has(neighbor)) continue;
        const tentativeG = current.g + 1;
        const inOpen = openSet.includes(neighbor);
        if (!inOpen || tentativeG < neighbor.g) {
          neighbor.g = tentativeG;
          neighbor.h = heuristic(neighbor, finish);
          neighbor.f = neighbor.g + neighbor.h;
          neighbor.previousNode = current;
          if (!inOpen) openSet.push(neighbor);
        }
      }
    }
    return visited;
  },

  bfs: (grid, start, finish) => {
    const visited: GridNode[] = [];
    const queue: GridNode[] = [start];
    start.isVisited = true;
    while (queue.length) {
      const current = queue.shift()!;
      visited.push(current);
      if (current === finish) return visited;
      for (const neighbor of getNeighbors(current, grid)) {
        if (!neighbor.isVisited) {
          neighbor.isVisited = true;
          neighbor.previousNode = current;
          queue.push(neighbor);
        }
      }
    }
    return visited;
  },

  dfs: (grid, start, finish) => {
    const visited: GridNode[] = [];
    const stack: GridNode[] = [start];
    start.isVisited = true;
    while (stack.length) {
      const current = stack.pop()!;
      visited.push(current);
      if (current === finish) return visited;
      for (const neighbor of getNeighbors(current, grid)) {
        if (!neighbor.isVisited) {
          neighbor.isVisited = true;
          neighbor.previousNode = current;
          stack.push(neighbor);
        }
      }
    }
    return visited;
  },

  greedy: (grid, start, finish) => {
    const visited: GridNode[] = [];
    const openSet: GridNode[] = [start];
    start.h = heuristic(start, finish);
    start.isVisited = true;
    while (openSet.length) {
      openSet.sort((a, b) => a.h - b.h);
      const current = openSet.shift()!;
      visited.push(current);
      if (current === finish) return visited;
      for (const neighbor of getNeighbors(current, grid)) {
        if (!neighbor.isVisited) {
          neighbor.isVisited = true;
          neighbor.previousNode = current;
          neighbor.h = heuristic(neighbor, finish);
          openSet.push(neighbor);
        }
      }
    }
    return visited;
  },
};

const algorithmInfo: Record<string, { name: string; blurb: string }> = {
  dijkstra: {
    name: "Dijkstra's Algorithm",
    blurb:
      'Visits nodes in order of known distance from the start. Guarantees the shortest path on weighted and unweighted graphs.',
  },
  astar: {
    name: 'A* Search',
    blurb:
      "Dijkstra plus a Manhattan-distance heuristic pulling the search toward the goal. Guarantees the shortest path while visiting far fewer nodes.",
  },
  bfs: {
    name: 'Breadth-First Search',
    blurb:
      'Expands outward level by level. Guarantees the shortest path on unweighted graphs like this grid.',
  },
  dfs: {
    name: 'Depth-First Search',
    blurb:
      'Dives as deep as possible before backtracking. Does not guarantee the shortest path — watch it wander.',
  },
  greedy: {
    name: 'Greedy Best-First',
    blurb:
      'Always chases the node that looks closest to the goal. Fast, but the path it finds may not be the shortest.',
  },
};

type RunState = 'idle' | 'running' | 'done' | 'no-path';

const ShortestPathVisualizer: React.FC = () => {
  const [grid, setGrid] = useState<GridNode[][]>(createGrid);
  const [algorithm, setAlgorithm] = useState('dijkstra');
  const [tool, setTool] = useState<'wall' | 'eraser'>('wall');
  const [runState, setRunState] = useState<RunState>('idle');
  const [stats, setStats] = useState({ pathLength: 0, visitedCount: 0 });
  const mouseDownRef = useRef(false);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const up = () => {
      mouseDownRef.current = false;
    };
    window.addEventListener('mouseup', up);
    return () => {
      window.removeEventListener('mouseup', up);
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, []);

  const paintCell = (row: number, col: number) => {
    const node = grid[row][col];
    if (node.isStart || node.isFinish) return;
    const nextWall = tool === 'wall';
    if (node.isWall === nextWall) return;
    node.isWall = nextWall;
    setGrid((g) => [...g]);
  };

  const setCellClass = (node: GridNode, className: string) => {
    const el = document.getElementById(`node-${node.row}-${node.col}`);
    if (el) el.className = className;
  };

  const clearAnimations = useCallback((g: GridNode[][]) => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    for (const row of g) {
      for (const node of row) {
        if (!node.isStart && !node.isFinish && !node.isWall) {
          setCellClass(node, 'node');
        }
      }
    }
  }, []);

  const resetGrid = () => {
    if (runState === 'running') return;
    clearAnimations(grid);
    setGrid(createGrid());
    setRunState('idle');
  };

  const visualize = () => {
    if (runState === 'running') return;
    setRunState('running');

    // Reset pathfinding state but keep walls
    clearAnimations(grid);
    for (const row of grid) {
      for (const node of row) {
        node.isVisited = false;
        node.distance = Infinity;
        node.previousNode = null;
        node.f = 0;
        node.g = 0;
        node.h = 0;
      }
    }

    const start = grid[START.row][START.col];
    const finish = grid[FINISH.row][FINISH.col];
    const visited = algorithms[algorithm](grid, start, finish);

    const path: GridNode[] = [];
    if (finish.previousNode || visited.includes(finish)) {
      let current: GridNode | null = finish;
      while (current) {
        path.unshift(current);
        current = current.previousNode;
      }
    }
    const found = path.length > 1;

    visited.forEach((node, i) => {
      timeoutsRef.current.push(
        window.setTimeout(() => {
          if (!node.isStart && !node.isFinish) setCellClass(node, 'node node-visited');
        }, 8 * i)
      );
    });

    const pathDelay = 8 * visited.length;
    if (found) {
      path.forEach((node, i) => {
        timeoutsRef.current.push(
          window.setTimeout(() => {
            if (!node.isStart && !node.isFinish) setCellClass(node, 'node node-path');
          }, pathDelay + 35 * i)
        );
      });
    }

    timeoutsRef.current.push(
      window.setTimeout(() => {
        setStats({ pathLength: found ? path.length - 1 : 0, visitedCount: visited.length });
        setRunState(found ? 'done' : 'no-path');
      }, pathDelay + (found ? 35 * path.length : 0))
    );
  };

  const info = algorithmInfo[algorithm];

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12">
      <header className="mb-10">
        <p className="font-mono text-sm text-mist mb-2">
          <span className="text-accent">~</span>/demos <span className="text-gray-600">$</span>{' '}
          ./pathfind --algorithm {algorithm}
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Pathfinding Visualizer</h1>
        <p className="text-mist max-w-2xl">
          Draw walls, pick an algorithm, and watch it search. Green is the start, white is the
          goal, the glowing trail is the path it found.
        </p>
      </header>

      {/* Controls */}
      <div className="bg-panel border border-edge rounded-xl p-5 mb-6 flex flex-wrap items-end gap-5">
        <div>
          <label htmlFor="algorithm-select" className="block font-mono text-xs text-mist mb-2">
            algorithm
          </label>
          <select
            id="algorithm-select"
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            disabled={runState === 'running'}
            className="bg-ink border border-edge text-white rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-accent"
          >
            {Object.entries(algorithmInfo).map(([key, a]) => (
              <option key={key} value={key}>
                {a.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <p className="font-mono text-xs text-mist mb-2">tool</p>
          <div className="flex gap-2">
            {(['wall', 'eraser'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setTool(t)}
                className={`px-4 py-2 rounded-lg text-sm font-mono transition-colors ${
                  tool === t
                    ? 'bg-accent text-ink font-semibold'
                    : 'bg-ink border border-edge text-mist hover:border-accent/50 hover:text-accent'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 ml-auto">
          <button
            onClick={visualize}
            disabled={runState === 'running'}
            className="btn-accent disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {runState === 'running' ? 'Searching…' : 'Visualize'}
          </button>
          <button
            onClick={resetGrid}
            disabled={runState === 'running'}
            className="btn-outline disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            Reset grid
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="overflow-x-auto mb-6">
        <div
          className="grid-container select-none"
          onDragStart={(e) => e.preventDefault()}
          onMouseLeave={() => {
            mouseDownRef.current = false;
          }}
        >
          {grid.map((row, r) => (
            <div key={r} className="grid-row">
              {row.map((node, c) => (
                <div
                  key={c}
                  id={`node-${r}-${c}`}
                  className={`node${node.isStart ? ' node-start' : ''}${
                    node.isFinish ? ' node-finish' : ''
                  }${node.isWall ? ' node-wall' : ''}`}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    if (runState === 'running') return;
                    mouseDownRef.current = true;
                    paintCell(r, c);
                  }}
                  onMouseEnter={() => {
                    if (mouseDownRef.current && runState !== 'running') paintCell(r, c);
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Results */}
      {(runState === 'done' || runState === 'no-path') && (
        <div className="bg-panel border border-edge rounded-xl p-5 mb-6">
          {runState === 'no-path' ? (
            <p className="font-mono text-sm text-red-400">
              No path found — the goal is walled off. {stats.visitedCount} nodes were explored.
            </p>
          ) : (
            <div className="flex flex-wrap gap-8">
              <div>
                <p className="font-mono text-xs text-mist mb-1">path length</p>
                <p className="text-2xl font-bold text-accent">{stats.pathLength} steps</p>
              </div>
              <div>
                <p className="font-mono text-xs text-mist mb-1">nodes explored</p>
                <p className="text-2xl font-bold text-white">{stats.visitedCount}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Algorithm info + legend */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-panel border border-edge rounded-xl p-5">
          <h2 className="font-mono text-accent text-sm mb-2">{info.name}</h2>
          <p className="text-sm text-mist leading-relaxed">{info.blurb}</p>
        </div>
        <div className="bg-panel border border-edge rounded-xl p-5">
          <h2 className="font-mono text-accent text-sm mb-3">Legend</h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
            <span className="flex items-center gap-2">
              <span className="legend-swatch node-start" /> start
            </span>
            <span className="flex items-center gap-2">
              <span className="legend-swatch node-finish" /> goal
            </span>
            <span className="flex items-center gap-2">
              <span className="legend-swatch legend-wall" /> wall
            </span>
            <span className="flex items-center gap-2">
              <span className="legend-swatch legend-visited" /> visited
            </span>
            <span className="flex items-center gap-2">
              <span className="legend-swatch legend-path" /> path
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShortestPathVisualizer;
