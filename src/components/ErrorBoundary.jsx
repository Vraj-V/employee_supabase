function ErrorFallback({ error, resetErrorBoundary }) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white gap-4 p-4">
        <h2 className="text-2xl font-semibold">Something went wrong</h2>
        <pre className="text-red-400 text-sm max-w-md whitespace-pre-wrap">{error.message}</pre>
        <button
          onClick={resetErrorBoundary}
          className="bg-white text-black px-4 py-2 rounded-lg"
        >
          Try again
        </button>
      </div>
    )
  }
  
  export default ErrorFallback