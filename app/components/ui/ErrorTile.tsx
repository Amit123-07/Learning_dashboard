import { AlertTriangle } from 'lucide-react'

export default function ErrorTile({ message }: { message: string }) {
  return (
    <div className="col-span-12 bg-bg-2 border border-red-900/40 rounded-tile p-6 flex items-center gap-4">
      <AlertTriangle size={20} className="text-red-400 flex-shrink-0" />
      <div>
        <p className="text-sm font-medium text-red-300">Database connection failed</p>
        <p className="text-xs text-text-2 mt-1 font-mono">{message}</p>
        <p className="text-xs text-text-3 mt-2">
          Check your <code className="bg-bg-3 px-1 rounded">.env.local</code> file and ensure Supabase credentials are correct.
        </p>
      </div>
    </div>
  )
}
