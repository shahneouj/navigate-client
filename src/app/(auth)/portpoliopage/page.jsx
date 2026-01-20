import { FaUserCircle } from "react-icons/fa";

export default function ProfilePage() {
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="card bg-base-100 shadow">
        <div className="card-body items-center text-center">

          <FaUserCircle className="text-7xl" />

          <h2 className="text-xl font-bold mt-2">Siam</h2>
          <p className="opacity-70">siam@email.com</p>

          <button className="btn btn-outline mt-4">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}
