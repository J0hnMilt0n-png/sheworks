export default function ChatPage({ params }){
  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold">Chat with Provider</h1>
      <div className="bg-white mt-4 p-4 rounded shadow h-96 flex flex-col">
        <div className="flex-1 overflow-auto text-slate-600">This is a placeholder for real-time chat (to be implemented with WebSocket / Pusher)</div>
        <div className="mt-3 flex gap-2">
          <input className="flex-1 border rounded p-2" placeholder="Type a message..." />
          <button className="bg-pink-600 text-white px-4 py-2 rounded">Send</button>
        </div>
      </div>
    </div>
  )
}
