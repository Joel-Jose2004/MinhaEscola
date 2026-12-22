import { ChakraProvider} from "@chakra-ui/react"
import { HomePage } from "./page/homePage"
import { RouterProvider, createBrowserRouter} from 'react-router-dom';
import { ROUTE_LOGIN_PAGE,ROUTE_HOME_PAGE,ROUTE_ADMIN_PAGE,ROUTE_ADD_SCHOOL,
ROUTE_CREATE_ACCOUNT,ROUTE_HOME
 } from "./utils/constants"
import { AdminPage } from "./page/admin/adminPage"
import { Login } from "./page/login";
import AddSchool from "./page/admin/addSchool";

import { CreateUser } from "./page/createAccount";
import { Home } from "./page/home";
import { ProtectedRoute } from "./context/protectedRoute";
import {AuthProvider} from "./context/AuthContext";
import { NotFound } from "./page/notFound";

function App() {


const route=createBrowserRouter([
 
  {
  path:ROUTE_LOGIN_PAGE.route,
  element:<Login/>
  },{
     path:"*",
     element:<NotFound/>
  },{
    element:<ProtectedRoute allowedRoles={["schoolUser"]}/>,
    children:[
    {
      path:ROUTE_ADMIN_PAGE.route,
      element:<AdminPage/>  
    },{
      path:ROUTE_ADD_SCHOOL.route,
      element:<AddSchool/>
    }]
},{
   element:<ProtectedRoute allowedRoles={["user"]}/>,
   children:[
    {
    path:ROUTE_HOME_PAGE.route,
    element:<HomePage/>
   }
  ]
},{
  path:ROUTE_HOME.route,
  element:<Home/>
},{
  path:ROUTE_CREATE_ACCOUNT.route,
  element:<CreateUser/>
}
])

  return (
    <ChakraProvider >
      <AuthProvider>
        <RouterProvider router={route}/>
      </AuthProvider>
    </ChakraProvider>
  )
}

export default App
