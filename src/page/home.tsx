import { Box,Text,Flex,Button, useDisclosure, Spinner } from "@chakra-ui/react";
import { LoginModal } from "../components/modal/loginModal";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import {ROUTE_ADMIN_PAGE, ROUTE_CREATE_ACCOUNT, ROUTE_HOME_PAGE} from "../utils/constants";

export function Home(){

    const {isOpen,onOpen,onClose}=useDisclosure()
    const { user, loading} =useAuth()
    const navigate=useNavigate()
    
    if(loading) return <Box display={"flex"} justifyContent={"center"} alignItems={"center"}
    height={"100vh"}>
            <Spinner />
        </Box>

    if(user?.role==="user"){ navigate(ROUTE_HOME_PAGE.route)

    }else if(user?.role==="schoolUser"){ navigate(ROUTE_ADMIN_PAGE.route) }

    return(
        <Box
        maxHeight={"auto"}
         height={"100vh"}
        bgGradient="linear(to-r, #090c1e, #0f2c50 50%, #090c1e)"
        display={"flex"}
        flexDirection={"column"}
        alignItems={"center"}
        gap={{base:"10%",md:"18%",lg:"20%"}}
        >

        <Box width={"100%"}
          padding={"10px"}>
            <Text color={"white"}
            fontSize={"25px"}>MinhaEscola</Text>
        </Box>

         <Box  width={{base:"100%",md:"80%",lg:"50%"}} gap={3} 
         display={"flex"} flexDirection={"column"}>
             <Flex flexDirection={"column"} >
                <Text
                 color={"white"}
                 textAlign={"center"}
                 fontSize={{base:"25px",md:"40px",lg:"45px"}}
                 fontWeight={"medium"}>Encontre a Escola Ideal e</Text>
                
                <Text
                 color={"white"}
                 fontSize={{base:"25px",md:"40px",lg:"45px"}}
                 textAlign={"center"}
                 fontWeight={"medium"}>Explore
                  o Maior Acerto de</Text>

                <Text
                 textAlign={"center"}
                 fontSize={{base:"25px",md:"40px",lg:"45px"}}
                 bgGradient="linear(to-r, blue.400, purple)"
                 bgClip="text"
                 fontWeight={"medium"}> Teses & Dissertações</Text>

             </Flex>

             <Flex flexDirection={"column"}>
                <Text 
                fontSize={"18px"} display={"flex"} justifyContent={"center"} flexWrap={"wrap"}
                textAlign={"center"}
                color={"whiteAlpha.600"}>
                Conecte-se às melhores instituições de ensino do país e
               </Text>

               <Text 
                fontSize={"18px"}  display={"flex"} justifyContent={"center"} flexWrap={"wrap"}
                textAlign={"center"}
                color={"whiteAlpha.600"}>
                acesse livremente milhares
                de produções cientificas
               </Text>
             </Flex>

             <Flex justifyContent={"center"} gap={5}>
                <Button 
                variant={"outline"}
                color={"white"} 
                _hover={{bg:"rgb(255, 255, 255, 0.1)",
                    transform: "scale(1.15)"
                }}
                borderColor={"grey"}
                borderWidth={"2px"}
                onClick={()=>onOpen()}
                >Iniciar Sessão</Button>
                <Button onClick={()=>navigate(ROUTE_CREATE_ACCOUNT.route)}>Cadastrar</Button>
             </Flex>
         </Box>   
          

        <LoginModal
        isOpen={isOpen}
        onClose={onClose}
         />   
        </Box>
    )
}