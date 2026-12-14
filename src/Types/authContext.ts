import type { userInterface } from "./userType";


export interface AuthContextType {

    user: userInterface | null;
    loading: boolean;
    login: (
        email: string,
        password: string
    ) => Promise<void>;

    logout: () => Promise<void>;
}