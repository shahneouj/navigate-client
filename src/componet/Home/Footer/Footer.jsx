'use client'
import Container from "@/componet/share/Contener/Contener";
import { FaFacebookF, FaTwitter, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-base-200 rounded-3xl p-10 text-base-content mt-10">
      {/* Top Section */}
      <Container>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          {/* Brand */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              ✦ Navigate
            </h2>

            <div className="space-y-1 text-sm opacity-80">
              <span className="badge badge-primary badge-outline">
                Contact us:
              </span>
              <p>Email: info@positivus.com</p>
              <p>Phone: 555-567-8901</p>
              <p>
                Address: 1234 Main St<br />
                Moonstone City, Stardust State 12345
              </p>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-2 text-sm">
            <a className="link link-hover">About us</a>
            <a className="link link-hover">Services</a>
            <a className="link link-hover">Use Cases</a>
            <a className="link link-hover">Pricing</a>
            <a className="link link-hover">Blog</a>
          </div>

          {/* Newsletter */}
          <div className="bg-base-300 p-6 rounded-2xl space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="input input-bordered w-full"
            />
            <button className="btn btn-primary w-full">
              Subscribe to news
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="divider my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm opacity-80">
          <p>© 2023 Positivus. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            <a className="link link-hover">Privacy Policy</a>

            <div className="flex gap-3 text-lg">
              <a className="btn btn-circle btn-ghost btn-sm">
                <FaLinkedinIn />
              </a>
              <a className="btn btn-circle btn-ghost btn-sm">
                <FaFacebookF />
              </a>
              <a className="btn btn-circle btn-ghost btn-sm">
                <FaTwitter />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
