import { Flex } from "@chakra-ui/react";
import Topbar from "./topBar";


interface Props {
    children: React.ReactNode;

}

export default function DashboardLayout({children}: Props) {
 

    return (

        <Flex
            maxH="100vh"
            bg="background"
        >
          
            <Flex
                flex="1"
                direction="column"
                width={{base:"80%",md:"80%",lg:"100%"}}
                position={"absolute"}
            >

                <Topbar/>

                <Flex
                    flex="1"
                    p={8} 
                    bg={"blackAlpha.200"}
                    width={{base:"124%",lg:"100%"}}
                >
                    {children}
                </Flex>
             
            </Flex>

        </Flex>

    )

}