import { useCounterStore } from "../stores/useCounterStore";

/**
 * Home component that demonstrates shared state management using Zustand.
 * It renders multiple counters that all reflect the same global state.
 */
function Home() {
  // Extract state and actions from the store
  const counter = useCounterStore((state) => state.newCounter);
  const increment = useCounterStore((state) => state.incrementCounter);
  const decrement = useCounterStore((state) => state.decrementCounter);
  const reset = useCounterStore((state) => state.resetCounter);

  // Debug log to monitor re-renders
  console.log("Home rendered with counter value:", counter);

  return (
    <div className="p-10 space-y-6">
      {/* Rendering 4 identical counters to show that they share the same state */}
      {[1, 2, 3, 4].map((_, index) => (
        <div key={index} className="bg-white p-5 shadow-lg rounded-lg">
          <h2 className="text-xl font-semibold">
            Counter Instance {index + 1}: <span className="text-blue-600">{counter}</span>
          </h2>

          <div className="flex gap-4 mt-3">
            <button 
              onClick={increment} 
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded transition-colors"
            >
              + Increment
            </button>
            <button 
              onClick={decrement} 
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition-colors"
            >
              - Decrement
            </button>
            <button 
              onClick={reset} 
              className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Home;