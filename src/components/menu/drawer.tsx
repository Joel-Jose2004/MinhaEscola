import { Box, Text,Flex} from "@chakra-ui/react";
import {
  Drawer,
  DrawerBody,
  DrawerFooter,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
} from '@chakra-ui/react'
import type { UniversityInterface } from "../../Types/universityInterface";
import ScrollVelocity from "../scrollVelocity";
import { IoLocationOutline } from "react-icons/io5";

interface props{
    isOpen:boolean,
    instData:UniversityInterface,
    onClose:()=>void,
}


export function DrawerPage({ isOpen, onClose, instData }: props){
 
  

    return(
        <Box>
 <Drawer
        isOpen={isOpen}
        placement='left'
        onClose={onClose}
      >
        <DrawerOverlay 
         backdropFilter="auto"
        backdropBlur="3px"/>

        <DrawerContent bg={"white"} width={"100%"} maxWidth={"500px"}>
          <DrawerCloseButton color="white"/>

          <DrawerHeader bg={"#090c1e"} color="white">{instData?.name}</DrawerHeader>

          <DrawerBody display={"flex"} flexDirection={"column"} gap={6}>
             <img src={instData?.imagem} alt="logo" width={"500px"} height={"100px"}/>


             <Text color="black" fontWeight="bold">
               {instData?.name}
             </Text>


             <Box>
                <Flex alignItems={"center"} gap={2}>
                    <IoLocationOutline/>
                    <Text color="black" fontWeight="medium">{instData?.location}</Text>
                </Flex>
             </Box>

              <Box padding={2} width="100%" 
              display="flex" flexDirection="column" gap={2} marginTop={2}>
                <Text color="grey" fontWeight={"medium"}>Cursos disponíveis</Text>
              <ScrollVelocity
                  text={instData?.courses}
                 speed={60}
                  />
              </Box>
          </DrawerBody>

        </DrawerContent>
      </Drawer>
        </Box>
    )
}