import { useState } from "react";

interface UserDropdownProps {
  username: string;
  onLogout: () => void;
}

const UserDropdown: React.FC<UserDropdownProps> = ({ username, onLogout }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2 bg-purple-800 px-3 py-1 rounded-full text-white shadow hover:bg-purple-700 transition"
      >
        <img
          src="https://i.imgur.com/4M34hi2.png"
          alt="avatar"
          className="w-8 h-8 rounded-full"
        />
        <span className="font-medium">{username}</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-48 bg-purple-900 text-white rounded-xl shadow-lg z-50 p-4 space-y-2">
          <div>
            <p className="text-sm font-bold">{username}</p>
            <p className="text-xs text-gray-300">Bio: (add yours)</p>
            <button className="text-xs text-purple-300 hover:underline">Edit</button>
          </div>
          <hr className="border-purple-700" />
          <button
            onClick={onLogout}
            className="w-full text-left text-sm text-red-400 hover:underline"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
};

export default UserDropdown;
