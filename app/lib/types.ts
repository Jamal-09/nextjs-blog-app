export interface Post {
  id: number;
  title: string;
  body: string;
}

export type PostsContextType = Post[] | null;

export interface User {
  id?: string;
  userName?: string;
  email: string;
  password?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (user: User) => Promise<void>;
  logout: () => void;
  register: (user: User) => Promise<void>;
}

export interface LoginFormProps {
  email: string;
  password: string;
}

export interface SignupFormProps {
  userName: string;
  email: string;
  password: string;
}

export interface ToastProps {
  success?: boolean;
  isVisible?: boolean;
  message: string;
  cssOverride?: {
    width?: string;
  };
}

export interface AuthProps {
  type: string;
  children: React.ReactNode;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  message: {
    success?: boolean;
    message: string;
  };
}
