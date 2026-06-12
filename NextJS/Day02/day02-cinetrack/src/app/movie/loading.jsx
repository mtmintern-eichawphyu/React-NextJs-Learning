export default function MovieLoading(){
    const skeletonCards = [1,2,3];

    return(
       <div className="p-8 space-y-6 max-w-6xl mx-auto">
      {/* Title Skeleton */}
      <div className="h-9 w-48 bg-slate-800 rounded-lg animate-pulse" />
      <div className="h-4 w-64 bg-slate-800 rounded-lg animate-pulse" />

      {/* Grid Skeleton Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {skeletonCards.map((index) => (
          <div 
            key={index} 
            className="p-4 bg-slate-900/50 border border-slate-800/80 rounded-xl space-y-3 h-32 flex flex-col justify-center animate-pulse"
          >
            {/* Movie Title Skeleton */}
            <div className="h-5 bg-slate-800 rounded-md w-3/4" />
            {/* Movie Year/Rating Skeleton */}
            <div className="h-4 bg-slate-800 rounded-md w-1/2" />
          </div>
        ))}
      </div>
      </div>
    )
}