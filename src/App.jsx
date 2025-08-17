
export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full space-y-6">
        <h1 className="text-3xl font-bold text-blue-600 underline">
          Hello world!
        </h1>
        <p className="text-gray-700">
          This is a test of <span className="font-semibold">Tailwind CSS</span> utilities.
        </p>
        <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition duration-300">
          Click Me
        </button>
        <input 
          type="text" 
          placeholder="Type here..." 
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
}
