import { Box,Text,Button } from "@chakra-ui/react"
import { useNavigate } from "react-router-dom"
import { ROUTE_HOME} from "../utils/constants"

export function NotFound(){
    const navigate=useNavigate()
    return(
        <Box 
        height={"100vh"}
        display="flex" 
        justifyContent={"center"} 
        alignItems={"center"}
        flexDirection={"column"}
        gap={2}>

            <Text 
            color={"blue.400"}
            fontSize={"16px"}
            fontWeight={"medium"}>404</Text>
            <Text 
             fontWeight={"bold"}
             fontSize={"30px"}>Esta Página não existe</Text>
             <Button 
             colorScheme="blue"
              variant={"solid"}
              onClick={()=>navigate(ROUTE_HOME.route)}>Voltar</Button>
            
        </Box>
    )
}