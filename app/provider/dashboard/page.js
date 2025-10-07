export default function ProviderDashboard(){
  return (
    <div>
      <h1 className="text-2xl font-bold">Provider Dashboard</h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">Manage Orders (accept/reject)</div>
        <div className="bg-white p-4 rounded shadow">Messages</div>
        <div className="bg-white p-4 rounded shadow">Profile & Portfolio</div>
        <div className="bg-white p-4 rounded shadow">Payments</div>
      </div>
    </div>
  )
}
