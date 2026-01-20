import { FaUserCircle } from "react-icons/fa";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 px-4">
      <div className="card w-full max-w-lg bg-base-100 shadow-xl">
        <div className="card-body space-y-4">

          <h2 className="text-3xl font-bold text-center">
            Create Account
          </h2>
          <p className="text-center text-sm opacity-70">
            Join us and get started
          </p>

          {/* Avatar Upload (UI only) */}
          <div className="flex flex-col items-center gap-2">
            <FaUserCircle className="text-7xl opacity-70" />
            <button className="btn btn-sm btn-outline">
              Upload Avatar
            </button>
            <p className="text-xs opacity-60">
              (You’ll upload to imgbb later)
            </p>
          </div>

          {/* Name Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">First Name</span>
              </label>
              <input
                type="text"
                placeholder="First name"
                className="input input-bordered w-full"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Last Name</span>
              </label>
              <input
                type="text"
                placeholder="Last name"
                className="input input-bordered w-full"
              />
            </div>
          </div>

          {/* Email */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Email</span>
            </label>
            <input
              type="email"
              placeholder="you@email.com"
              className="input input-bordered w-full"
            />
          </div>

          {/* Password */}
          <div className="form-control">
            <label className="label">
              <span className="label-text">Password</span>
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="input input-bordered w-full"
            />
          </div>

          <button className="btn btn-primary w-full mt-2">
            Create Account
          </button>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <a href="/login" className="link link-primary">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
