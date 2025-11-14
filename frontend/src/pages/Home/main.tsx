export const HomePage = () => {
  return (
    <div className="space-y-6">
      <div className="rounded-lg bg-white p-6 shadow">
        <h2 className="text-xl font-semibold text-gray-900">Welcome to AutoClean</h2>
        <p className="mt-2 text-gray-600">
          A simple script that identifies and removes temporary or duplicate files from a selected
          folder.
        </p>
      </div>

      <div className="rounded-lg bg-white p-6 shadow">
        <h3 className="text-lg font-semibold text-gray-900">Features</h3>
        <ul className="mt-4 space-y-2">
          <li className="flex items-start">
            <svg
              className="mr-2 h-5 w-5 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-700">
              Identify and remove temporary files (.tmp, .temp, .cache)
            </span>
          </li>
          <li className="flex items-start">
            <svg
              className="mr-2 h-5 w-5 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-700">Detect system temporary file naming patterns</span>
          </li>
          <li className="flex items-start">
            <svg
              className="mr-2 h-5 w-5 text-green-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="text-gray-700">Free up disk space automatically</span>
          </li>
        </ul>
      </div>

      <div className="rounded-lg bg-blue-50 p-6">
        <h3 className="text-lg font-semibold text-blue-900">Getting Started</h3>
        <p className="mt-2 text-blue-700">
          Select a folder to scan for temporary files and start cleaning up your disk space.
        </p>
        <button className="mt-4 rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
          Start Cleanup
        </button>
      </div>
    </div>
  );
};

export default HomePage;
