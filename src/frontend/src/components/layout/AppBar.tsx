export function AppBar() {
  return (
    <header className="flex items-center justify-between bg-lexichat-primary px-4 py-3 text-white shadow-md">
      <div className="flex items-center gap-3">
        <img 
          src="/assets/generated/lexichat-logo.dim_512x512.png" 
          alt="LexiChat Logo" 
          className="h-10 w-10 rounded-full bg-white/10 p-1"
        />
        <h1 className="text-xl font-semibold">LexiChat AI</h1>
      </div>
      
      <div className="relative">
        <div className="flex h-[50px] w-[100px] items-center justify-center overflow-hidden rounded border border-white/20 bg-white/10">
          <img 
            src="/assets/generated/lexichat-mock-ad.dim_600x300.png" 
            alt="Advertisement" 
            className="h-full w-full object-cover"
          />
        </div>
        <span className="absolute -top-1 -right-1 rounded bg-yellow-400 px-1.5 py-0.5 text-[10px] font-bold text-gray-900">
          Ad
        </span>
      </div>
    </header>
  );
}
