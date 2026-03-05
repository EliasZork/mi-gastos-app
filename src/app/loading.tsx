export default function Loading() {
    return (
        <div className="flex flex-col min-h-screen px-4 pt-10 pb-32 max-w-md mx-auto relative animate-pulse">
            <header className="mb-8">
                <div className="h-10 bg-slate-800 rounded-lg w-2/3 mb-2"></div>
                <div className="h-4 bg-slate-800 rounded w-1/3"></div>
            </header>

            <div className="flex flex-col gap-6">
                <div className="h-32 bg-slate-800 rounded-3xl w-full"></div>
                <div className="h-20 bg-slate-800 rounded-2xl w-full mt-4"></div>
                <div className="h-12 bg-slate-800 rounded-full w-full mt-2"></div>
            </div>
        </div>
    )
}
