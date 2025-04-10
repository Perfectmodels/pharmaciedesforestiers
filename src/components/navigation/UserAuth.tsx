
import React from "react";
import { Link } from "react-router-dom";
import { User, UserIcon } from "lucide-react";
import { User as SupabaseUser } from "@supabase/supabase-js";

interface UserAuthProps {
  user: SupabaseUser | null;
  handleSignOut: () => Promise<void>;
}

const UserAuth: React.FC<UserAuthProps> = ({ user, handleSignOut }) => {
  return (
    <>
      {user ? (
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">
            {user.email}
          </span>
          <button 
            onClick={handleSignOut}
            className="text-sm font-medium text-red-600 hover:text-red-700"
          >
            Déconnexion
          </button>
        </div>
      ) : (
        <Link to="/auth" className="flex items-center text-sm font-medium text-gray-700 hover:text-primary">
          <UserIcon className="h-5 w-5 mr-1" />
          <span>Connexion</span>
        </Link>
      )}
    </>
  );
};

export default UserAuth;
