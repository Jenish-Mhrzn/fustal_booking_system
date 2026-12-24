import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { meApi } from "../api/meApi";
import type { User } from "../types/user";

interface authContextProps {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
}
export const AuthContext = createContext<authContextProps | undefined>(
  undefined,
);

interface childrenProps {
  children: ReactNode;
}
const AuthProvider = ({ children }: childrenProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await meApi();
        setUser(data);
      } catch (err) {
        console.log(err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading,setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context == undefined) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
