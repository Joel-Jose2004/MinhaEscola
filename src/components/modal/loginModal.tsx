import { Box,  Spinner, useToast, InputGroup, InputLeftElement, InputRightElement} from "@chakra-ui/react";
import { Text, Button,Modal, ModalContent, ModalBody,
        ModalOverlay, ModalHeader, Input,VStack} from '@chakra-ui/react'
import { useState } from "react";
import { BiLock } from "react-icons/bi";
import { useNavigate } from "react-router-dom";
import { useAuthRepository } from "../../repository/useAuthRepository";
import { BsEye, BsEyeSlash } from "react-icons/bs";
import { TfiEmail } from "react-icons/tfi";
import { ROUTE_CREATE_ACCOUNT } from "../../utils/constants";

interface ModalProps{
    isOpen:boolean,
    onClose:()=>void,
 
}

export function LoginModal({isOpen,onClose,}:ModalProps){
const toast=useToast()
const navigate=useNavigate()
  const log=useAuthRepository(state=>state.login)
  const [loader, setLoader] = useState(false)
  const [dadosDador, setdadosDador] = useState({
    email: "",
    password: ""
  })
  const [eyeOpen,setEyeOpen]=useState(true)
   const [typeInput,setTypeInput]=useState("password")
   
   const SeePassword=()=>{
      if(eyeOpen==true){
         setEyeOpen(false)
        setTypeInput("text")
      }else{
        setEyeOpen(true)
        setTypeInput("password")
      }
   }


  const login = async () => {

    if (dadosDador?.email !== "" && dadosDador?.password !== "") {
      setLoader(true)

    setTimeout(()=>{
           log(dadosDador.email, dadosDador.password)
  .then(() => {

    setLoader(false);
    navigate("/");

  })
  .catch((error) => {
        console.error("ERRO:", error);
    console.log("Código:", error?.code);

    setLoader(false);

    switch (error?.code) {

      case "auth/invalid-email":

        toast({
          title: "E-mail inválido",
          description: "Digite um endereço de e-mail válido.",
          status: "warning",
          duration: 3000,
          isClosable: true,
        });

        break;

      case "auth/invalid-credential":

        toast({
          title: "Credenciais inválidas",
          description: "O e-mail ou a senha estão incorretos.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });

        break;

      case "auth/user-not-found":

        toast({
          title: "Usuário não encontrado",
          description: "Não existe uma conta associada a este e-mail.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });

        break;

      case "auth/too-many-requests":

        toast({
          title: "Muitas tentativas",
          description: "Tente novamente mais tarde.",
          status: "warning",
          duration: 3000,
          isClosable: true,
        });

        break;

      default:

        toast({
          title: "Erro",
          description: "Não foi possível iniciar sessão.",
          status: "error",
          duration: 3000,
          isClosable: true,
        });

        break;
    }
    

    });
},3000)
      
      

    } else {
      toast({
        title: "Alerta",
        description: "Preencha todos os campos",
        status: "warning",
        duration: 3000,
        isClosable: true
      })
    }



  }


  
 
    return(
        <Box>
         
    <Modal isOpen={isOpen} onClose={onClose}>
              <ModalOverlay  
               backdropFilter="auto"
                backdropBlur="5px"/>
                 <ModalContent  padding={2} bg={"#031636"} borderColor={"blue.900"} borderWidth={"1px"}
                  width={{base:"90%",md:"100%",lg:"100%"}}>
                    
                    <ModalHeader display={"flex"} justifyContent={"center"} color={"white"}
                    fontWeight={"bold"} fontSize={"larger"}>Login</ModalHeader>
                    <ModalBody  w={"100%"} display={"flex"} 
                      flexDirection={{base:"column",md:"row",lg:"row"}} gap={{base:"12px",md:"0px",lg:"0px"}}>
                     <VStack gap={5}  width={"100%"}>
                               <Box w="100%">
                                 <Text fontWeight={"normal"} color="white">Email</Text>
                                  <InputGroup >
                                       <InputLeftElement>
                                               <TfiEmail color="white"/>                             
                                      </InputLeftElement>
                               <Input type="email" placeholder="Email" focusBorderColor="white"
                                   required
                                   color={"white"}
                                   name="email"
                                   value={dadosDador.email}
                                   onChange={(event) => setdadosDador({ ...dadosDador, email: event.target.value })} />         
                                </InputGroup>
                              </Box>
                     
                               <Box w="100%">
                                 <Text fontWeight={"normal"} color="white">Password</Text>
                     
                                 <InputGroup >
                                           <InputLeftElement >
                                                   <BiLock color="white"/>              
                                          </InputLeftElement>
                              
                                           <InputRightElement >
                                                  {eyeOpen?<BsEyeSlash color="white" cursor={"pointer"} onClick={()=>SeePassword()}/>
                                                  :
                                                  <BsEye color="white" cursor={"pointer"} onClick={()=>SeePassword()}/>  }             
                                          </InputRightElement>
                     
                                 <Input type={typeInput} placeholder={"Password"} focusBorderColor="white"
                                    color={"white"}
                                   required
                                   name="password"
                                   value={dadosDador.password}
                                   onChange={(event) => setdadosDador({ ...dadosDador, password: event.target.value })} />
                                   </InputGroup>       
                     
                               </Box>
                     
                               <Box w={"100%"}>

                                 <Button onClick={login}
                                   colorScheme={"green"}
                                   bgGradient={"linear(to-r,  #0f2c50,blue.300)"}
                                   disabled={loader?true:false}
                                   width={"100%"} variant={"solid"}
                                    transition={"ease"}
                                   _hover={{bgGradient:"linear(to-r,blue.300,#0f2c50)",
                                     
                                   }}
                                   >
                                   {loader ? <Spinner />: "Login"}
                                   </Button>
                                   
                                   </Box>
                               <Box width={"100%"} display={"flex"} justifyContent={"space-between"}
                               flexDirection={"column"} >
                                 <Text
                                   color={"white"} flexWrap={"wrap"}
                                   width={"100%"} display={"flex"} justifyContent={"center"}>
                                   Não tenho uma conta?
                                   <Button variant={"link"} colorScheme="white"
                                     onClick={()=>navigate(ROUTE_CREATE_ACCOUNT.route)}>Criar Conta</Button></Text>
                     
                                     
                               </Box>
                             </VStack>
                        
                  </ModalBody>
               </ModalContent>
            </Modal>




        </Box>
    )
}