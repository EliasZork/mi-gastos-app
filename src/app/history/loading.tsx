export default function LoadingHistory() {
    return (
        <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative animate-pulse">
            <header className="mb-8">
                <div className="h-10 bg-slate-800 rounded-lg w-1/2 mb-2"></div>
                <div className="h-4 bg-slate-800 rounded w-1/3"></div>
            </header>

            <div className="flex flex-col gap-4">
                {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-24 bg-slate-800 rounded-2xl w-full"></div>
                ))}
            </div>
        </div>
    )
}
