import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import DemoLayout from './components/DemoLayout';

const SnakeGame = lazy(() => import('./components/SnakeGame'));
const ShortestPathVisualizer = lazy(() => import('./components/ShortestPathVisualizer'));
const CommandLine = lazy(() => import('./components/CommandLine'));
const EcommerceStore = lazy(() => import('./components/ecommerce/EcommerceStore'));
const AssemblyVisualizer = lazy(() => import('./components/AssemblyVisualizer'));
const MockOSVisualizer = lazy(() => import('./components/MockOSVisualizer'));
const ReservationAnalyzer = lazy(() => import('./components/ReservationAnalyzer'));

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/snake-game"
          element={
            <DemoLayout title="Snake Game">
              <SnakeGame />
            </DemoLayout>
          }
        />
        <Route
          path="/pathfinding"
          element={
            <DemoLayout title="Pathfinding Visualizer">
              <ShortestPathVisualizer />
            </DemoLayout>
          }
        />
        <Route
          path="/cli"
          element={
            <DemoLayout title="Command Line">
              <CommandLine />
            </DemoLayout>
          }
        />
        <Route
          path="/tech-store"
          element={
            <DemoLayout title="Tech Store">
              <EcommerceStore />
            </DemoLayout>
          }
        />
        <Route
          path="/assembly-visualizer"
          element={
            <DemoLayout title="Assembly Visualizer">
              <AssemblyVisualizer />
            </DemoLayout>
          }
        />
        <Route
          path="/os-visualizer"
          element={
            <DemoLayout title="OS Visualizer">
              <MockOSVisualizer />
            </DemoLayout>
          }
        />
        <Route
          path="/reservation-analyzer"
          element={
            <DemoLayout title="Reservation Analyzer">
              <ReservationAnalyzer />
            </DemoLayout>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
