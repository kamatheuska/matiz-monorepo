import React, { createContext, ReactNode, useCallback, useState } from "react";

interface User {
  name: string;
}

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
};
