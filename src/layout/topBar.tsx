import {
    Box,
    Button,
    Flex,
    Heading,
    IconButton,
    Spacer
} from "@chakra-ui/react";

import {
    FiBell,
    FiHelpCircle
} from "react-icons/fi";

import SearchInput from "../components/search/searchInput";
import UserAvatar from "../components/avatar/userAvatar";


export default function Topbar(){

    return(

        <Flex
            h="85px"
            bg="white"
            px={8}
            align="center"
            borderBottom="1px solid"
            borderColor="gray.200"
           
        >

            <Heading
                size="md"
                color="gray.700"
            >
              MinhaEscola Admin
            </Heading>

            <Spacer display={{base:"none",md:"flex",lg:"flex"}}/>
            

            <Box
             display={{base:"none",lg:"flex"}}><SearchInput/></Box>

            <Flex
                ml={6}
                gap={2}
            >
             
            <Button variant={"ghost"} color={"blue.600"}
            display={{base:"none",md:"flex",lg:"flex"}}>Adicionar escola</Button>
            
                <IconButton
                    aria-label="Notificações"
                    icon={<FiBell/>}
                    variant="ghost"
                    borderRadius="full"
                    display={{base:"none",md:"flex",lg:"flex"}}
                />

                <IconButton
                    aria-label="Ajuda"
                    icon={<FiHelpCircle/>}
                    variant="ghost"
                    borderRadius="full"
                    display={{base:"none",md:"flex",lg:"flex"}}
                />

            </Flex>

            <Flex ml={5}>

                <UserAvatar/>

            </Flex>

        </Flex>

    )

}