import {
    Avatar,
    Flex,
    Text
} from "@chakra-ui/react";

import {useAuth} from "../../context/AuthContext";





export default function UserAvatar(){
         const {user}=useAuth()

    return(

        <Flex
            align="center"
            gap={3}
            cursor="pointer"
        >

            <Avatar
                size="sm"
                name={user?.name}
            />

            <Flex
                direction="column"
            >

                <Text
                    fontWeight="600"
                    fontSize="14px"
                >
                    {user?.name}
                </Text>

                <Text
                    fontSize="12px"
                    color="gray.500"
                    display={{base:"none",lg:"flex"}}
                >
                    Administrador
                </Text>

            </Flex>

        </Flex>

    )

}