import React, {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

interface User {
  name: string;
}
type AuthContext = {
  user?: User | null;
  setUser: (user: User | null) => void;
  login: Login;
  logout: Logout;
};

type Logout = () => Promise<void>;
const Context = createContext({} as AuthContext);

type Login = (args: { email: string; password: string }) => Promise<void>;

type Props = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: Props) => {
  const [user, setUser] = useState<User | null>();

  const login = useCallback<Login>(async (args) => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_CMS_URL}/api/users/login`,
      {
        method: "POST",
        body: JSON.stringify(args),
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    if (res.ok) {
      const json = await res.json();
      setUser(json.user);
    } else {
      throw new Error("Invalid Login");
    }
  }, []);

  const logout = useCallback<Logout>(async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_CMS_URL}/api/users/logout`,
      {
        method: "POST",
        credentials: "include",
      }
    );
    if (res.ok) {
      setUser(null);
    } else {
      throw new Error("Error on logout");
    }
  }, []);

  useEffect(() => {
    const fetchMe = async () => {
      const result = await fetch(
        `${process.env.NEXT_PUBLIC_CMS_URL}/api/users/me`,
        {
          credentials: "include",
        }
      ).then((res) => res.json());

      setUser(result.user || null);
    };

    // fetchMe();
  }, []);

  return (
    <Context.Provider
      value={{
        user,
        setUser,
        login,
        logout,
      }}
    >
      {children}
    </Context.Provider>
  );
};

type UseAuth<T = User> = () => AuthContext;

export const useAuth: UseAuth = () => useContext(Context);
