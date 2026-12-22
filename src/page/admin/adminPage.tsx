import { Box, HStack, Icon,Text, Button, Stack, Heading } from "@chakra-ui/react"
import DashboardLayout from "../../layout/dashBoardLayout"
import { useEffect, useState } from "react"
import { UseAdminRepository } from "../../repository/useAdminRepository"
import { FiFilter, FiMapPin, FiPhone } from "react-icons/fi"
import CardContainer from "../../components/cards/cardContainer"
import DynamicCourseList from "../../components/forms/dinamicCourseList"
import SecondaryButton from "../../components/buttons/secondButton"
import PrimaryButton from "../../components/buttons/primaryButton"
import InputField from "../../components/forms/inputField"
import WebsiteInput from "../../components/forms/webSiteInput"
import CourseInput from "../../components/forms/courseInput"
import { useNavigate } from "react-router-dom"
import { ROUTE_HOME} from "../../utils/constants"
import {
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
} from '@chakra-ui/react'
import {
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
} from '@chakra-ui/react'



import {useAuth} from "../../context/AuthContext"


export function AdminPage() {
const navigate=useNavigate()
const getUni=UseAdminRepository(state=>state.getUniversities)
const getSchool=UseAdminRepository(state=>state.getSchools)
const listSchool=UseAdminRepository(state=>state.listSchool)
const listUni=UseAdminRepository(state=>state.listUni)
const [uni,setUni]=useState(true)
const [med,setMed]=useState(false)
const [upDateCard,setUpDateCard]=useState(false)

const [course, setCourse] = useState("");
const [courseName,setCourseName]=useState("");
const [webSiteName,setWebSiteName]=useState("");

const {user}=useAuth()

const [courses, setCourses] = useState<string[]>([]);
 const changeToMe=()=>{
    setUni(false)
    setMed(true)
 }

 const changeToUni=()=>{
  setMed(false)
  setUni(true)
 }
const Editar=(name:string,link:string,courses:string[])=>{
  setCourses(courses)
  setCourseName(name)
  setWebSiteName(link)
  setUpDateCard(true)
}

const handleAddCourse = () => {

    if (!course.trim()) return;

    if (courses.includes(course.trim())) return;

    setCourses([...courses, course.trim()]);

    setCourse("");

};

const ActualizarData=()=>{
   setCourseName("")
   setCourse("")
   setWebSiteName("")
   
  setCourses([])
}



const removeCourse = (index:number)=>{
    setCourses(
        courses.filter((_,i)=>i!==index)
    );

}


const CancelUpDate=()=>{
   setUpDateCard(false)
}

useEffect(()=>{
     getSchool(user?.id!)
      getUni(user?.id!)
    
},[user])


if(user?.role!=="schoolUser"){navigate(ROUTE_HOME.route)}
  
  return (
    <Box>
        <DashboardLayout> 
          
           <Box display={upDateCard?"flex":"none"} bg={"white"} width={"100%"} flexWrap={"wrap"} gap={7}
            padding={5}
            height={"auto"}
            minHeight={"480px"}
            >
               <Box width={"100%"}>
                    
                       <Heading     
                           size="lg"
                           mb={8}
                       >
      
                           Actualizar Escola
      
                       </Heading>
                </Box>
              
               <CardContainer>
              
      
                       <Stack spacing={6}>
      
                           <InputField
                               label="Nome da Escola"
                               placeholder="Digite o nome"
                               value={courseName}
                                onChange={setCourseName}/>
      
                           <WebsiteInput 
                            value={webSiteName}
                            onChange={setWebSiteName}/>
      
      
                           <CourseInput 
                               value={course}
                               onChange={setCourse}
                               onAdd={handleAddCourse}
                              />

                           <Box
                           height={"150px"}
                           overflowY={"scroll"}>

                              <DynamicCourseList
                                courses={courses}
                                removeCourse={removeCourse}
                            />
                          </Box>
                  
                            
                       </Stack>
      
                       <HStack
                           justify="end"
                           mt={10}
                       >
      
                           <SecondaryButton cancel={()=>CancelUpDate()}>
                               Cancelar
                           </SecondaryButton>
      
                           <PrimaryButton save={()=>ActualizarData()}>
                               Actualizar Escola
                           </PrimaryButton>
      
                       </HStack>
      
                   </CardContainer> 
                 
                   
           </Box>

          <Box width={"100%"} bg={"white"} padding={5}
            display={upDateCard?"none":"flex"} flexDirection={"column"} gap={5} borderRadius={5}
            height={"auto"}
            minHeight={"480px"}
            >
              
              <Box display={"flex"}  justifyContent={"space-between"}
              alignItems={"center"} flexWrap={"wrap"}>
                <Text
                 fontWeight={"bold"}
                 fontSize={"22px"}
                 >Listando todas as instituições</Text>

                <Menu>
                  <MenuButton as={Button} colorScheme="blue" >
                   <Text display={"flex"} alignItems={"center"} gap={2}><Icon as={FiFilter}/> Filtrar</Text>
                  </MenuButton>
                  <MenuList>
                    <MenuItem onClick={changeToUni} 
                    bg={uni?"#090c1e":"none"} 
                    color={uni?"white":"black"}>Universidade</MenuItem>

                    <MenuItem onClick={changeToMe} 
                    bg={med?"#090c1e":"none"} 
                    color={med?"white":"black"}>Escola</MenuItem>
                    
                  </MenuList>
                </Menu>
            </Box>


          <Box display={uni?"flex":"none"} width={"100%"} gap={5}>
          
          <TableContainer width={"100%"}>
            <Table variant='simple'>
                
                <Thead>
                  <Tr>
                    <Th>Nome</Th>
                    <Th>Localização</Th>
                    <Th>Contacto</Th>
                    <Th>Acção</Th>
                  </Tr>
                </Thead>
                <Tbody>
                  {listUni.map((index,item)=>(
                  <Tr key={item}>
                    <Td>{index.name}</Td>
                    <Td >
                       <Text display={"flex"} alignItems={"center"} gap={3}>
                          <Icon as={FiMapPin} /> {index.location}
                       </Text>
                       </Td>

                    <Td >
                      <Text display={"flex"} alignItems={"center"} gap={3}>
                         <Icon as={FiPhone} />
                         {index.phone}
                      </Text> 
                    </Td>

                    <Td>
                       <Button colorScheme="blue" variant={"outline"}
                       onClick={()=>Editar(index.name,index.link,index.courses)}>Editar</Button>
                    </Td>
                  </Tr>
                   ))}
                </Tbody>
               
              </Table>
            </TableContainer>
                 

            </Box>

            <Box display={med?"flex":"none"} width={"100%"}>
              
          <TableContainer width={"100%"}>
            <Table variant='simple'>
                
                <Thead>
                  <Tr>
                    <Th>Nome</Th>
                    <Th>Localização</Th>
                    <Th>Contacto</Th>
                    <Th>Acção</Th>
                  </Tr>
                </Thead>
                <Tbody>
             {listSchool.map((index,item)=>(
                  <Tr key={item}>
                    <Td>{index.name}</Td>
                    <Td >
                       <Text display={"flex"} alignItems={"center"} gap={3}>
                          <Icon as={FiMapPin} /> {index.location}
                       </Text>
                       </Td>

                    <Td >
                      <Text display={"flex"} alignItems={"center"} gap={3}>
                         <Icon as={FiPhone} />
                         {index.phone}
                      </Text> 
                    </Td>

                    <Td>
                       <Button colorScheme="blue" variant={"outline"}
                       onClick={()=>Editar(index.name,index.link,index.courses)}>Editar</Button>
                    </Td>
                  </Tr>
                 
          ))}
          
                </Tbody>
               
              </Table>
            </TableContainer>
            </Box>
            
        </Box>
        
    </DashboardLayout>
          
    </Box>
  )

}