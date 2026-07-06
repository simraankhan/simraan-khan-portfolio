const Loading = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <div className="border-4 border-gray-300 border-t-blue-500 rounded-full w-8 h-8 animate-spin"></div>
      <p className="mt-4 text-center text-gray-500">Loading...</p>
    </div>
  );
};

export default Loading;
