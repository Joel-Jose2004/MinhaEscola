import { createContext,  useContext,
    useEffect,
    useState,
    type ReactNode
   } from "react";
import type { AuthContextType } from "../Types/authContext"
import type { userInterface } from "../Types/userType";
import {useDataRepository} from "../repository/useDataRepository"
import {onAuthStateChanged} from "firebase/auth"
import {auth} from "../firebase/firebaseAuth"
import { useAuthRepository } from "../repository/useAuthRepository";

const AuthContext = createContext<AuthContextType | undefined>(
    undefined
);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {

    const [user, setUser] = useState<userInterface | null>(null);
    const [loading, setLoading] = useState(true);
    const getUser=useDataRepository(state=>state.getUser)
    const loginUser=useAuthRepository(state=>state.login)
    const signOut=useAuthRepository(state=>state.logout)

    useEffect(() => {

        let active = true;
         const verificar=onAuthStateChanged(auth,(user)=>{
           try{ 
               if (!user) {
                  if (active) setUser(null);
                  return;
             }

              getUser(user.uid).then((res)=>{
                setUser(res)
              })


           }catch(error){
                 console.error("Erro ao verificar autenticação:", error);

               if (active) setUser(null);
           }finally{
                if (active) setLoading(false);
           }
        
            
       })

      return ()=>{ 
        active = false;
         verificar()
        }

    }, []);



    async function login(email: string, password: string) {

        loginUser(email, password).then((res)=>{
            setUser(res as userInterface)
        });

    }

    async function logout() {
        await signOut(auth);
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );

}


export function useAuth() {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth deve ser utilizado dentro de AuthProvider"
        );
    }
    return context;
}
