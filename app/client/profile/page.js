export default function ClientProfile(){
  return (
    <div>
      <h1 className="text-2xl font-bold">Your Profile</h1>
      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded shadow">Profile details and edit</div>
        <div className="bg-white p-4 rounded shadow">Your Bookings & Orders</div>
        <div className="bg-white p-4 rounded shadow">Messages</div>
        <div className="bg-white p-4 rounded shadow">Favourites</div>
      </div>
    </div>
  )
}
