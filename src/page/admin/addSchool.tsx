import {  Heading, Stack,  HStack, useDisclosure, Button, Flex, Box, Input, Img, Spinner, useToast} from "@chakra-ui/react";
import DashboardLayout from "../../layout/dashBoardLayout";
import CardContainer from "../../components/cards/cardContainer";
import InputField from "../../components/forms/inputField";
import WebsiteInput from "../../components/forms/webSiteInput";
import CourseInput from "../../components/forms/courseInput";
import DynamicCourseList from "../../components/forms/dinamicCourseList";
import { useState } from "react";
import { UseAdminRepository } from "../../repository/useAdminRepository";
import SelectInput from "../../components/forms/selectInput";
import { useNavigate } from "react-router-dom";
import { SchoolDataModal } from "../../components/schoolDataModal";
import type { hourInterface, instituteInterface } from "../../Types/instituteType";
import { ROUTE_HOME } from "../../utils/constants";

import { GiPhotoCamera } from "react-icons/gi";
import {  upload } from "@vercel/blob/client";
import CourseInputColor from "../../components/forms/inputFieldColor";
import { useAuth } from "../../context/AuthContext";


export default function AddSchool(){
const [course, setCourse] = useState("");
const [colors,setColors]=useState("")
const [courseName,setCourseName]=useState("");
const {isOpen,onOpen,onClose}=useDisclosure()
const [webSiteName,setWebSiteName]=useState("");
const [category,setCategory]=useState("");
const [courses, setCourses] = useState<string[]>([]);

const toast=useToast()
const navigate=useNavigate()
const addSchool=UseAdminRepository(state=>state.addSchool)
const [dados,setDados]=useState<instituteInterface>()
const [getHora,setGetHora]=useState<hourInterface>()
const [weekendHora,setWeekendHora]=useState<hourInterface>()
const [imagem,setImagem]=useState<File>()
const [loader, setLoader] = useState(false)
const {user}=useAuth()  




  const handleImagem=(e:React.ChangeEvent<HTMLInputElement>)=>{
      const file=e.target.files?.[0]
      setImagem(file)
  }


  if(user?.role!="schoolUser") navigate(ROUTE_HOME.route)

  const handleAddCourse = () => {

    if (!course.trim()) return;

    if (courses.includes(course.trim())) return;

    setCourses([...courses, course.trim()]);

    setCourse("");

 };

 const AdicionarDados=()=>{
     onOpen()
 }


const uploadImage = async (file: File) => {
  const blob = await upload(file.name, file, {
    access: "public",
    handleUploadUrl: "/api/upload",
  });

  return blob.url;
};

const SaveData=async()=>{
     
    setLoader(true)
     const url = await uploadImage(imagem!);

    
    addSchool(
    url,    
    dados as instituteInterface,
    getHora as hourInterface,
    weekendHora as hourInterface,
    courseName,
    colors,
    webSiteName,
    category,
    courses,
    user?.id!).then(()=>{
        toast({
            title:"Adicionar Instituição",
            description:"Instituição adicionada com sucesso",
            status:"success",
            duration:3000
        })
        setLoader(false)
    }).catch(()=>{
           toast({
            title:"Adicionar Instituição",
            description:"Erro ao adicionar instituição adicionada com sucesso",
            status:"error",
            duration:3000
        })
        setLoader(false)
    })
}



const removeCourse = (index:number)=>{
    setCourses(
        courses.filter((_,i)=>i!==index)
    );

}




  

    return(

        <DashboardLayout>

            <CardContainer>

                <Heading

                    size="lg"

                    mb={8}

                >

                    Adicionar Nova Escola 

                </Heading>
                
               <Flex justifyContent={"space-between"}
                 > 
                <Stack spacing={6}  width={"40%"}>

                    <InputField
                        label="Nome da Escola"
                        placeholder="Digite o nome"
                        value={courseName}
                         onChange={setCourseName} />

                    <CourseInputColor value={colors} onChange={setColors}/>

                    <WebsiteInput 
                     value={webSiteName}
                     onChange={setWebSiteName}/>

                     <SelectInput value={category} onChange={setCategory}/>



                    <CourseInput 
                        value={course}
                        onChange={setCourse}
                        onAdd={handleAddCourse}
                       />
                      
                     <DynamicCourseList
                         courses={courses}
                         removeCourse={removeCourse}
                     />
                </Stack>

                  <Box  
                         border={"1px dashed #735c00"}
                        width={"40%"}>
                            {imagem ?(
                                <Img src={URL.createObjectURL(imagem)} height={"100%"}/>
                             ):(
                             <Box 
                             display={"flex"} justifyContent={"center"}
                             alignItems={"center"}
                             height={"100%"} position={"relative"}><GiPhotoCamera size={40}/></Box>

                             )}

                           <Input type="file" height={"85%"} position={"absolute"}
                           width={"37%"} 
                            opacity={"0%"} cursor={"pointer"} top={"13%"}
                             accept="image/*"
                             onChange={handleImagem}/>
                             
                     </Box>
                </Flex>

                <HStack
                    justify="end"
                    mt={10}
                >
                    <Button onClick={()=>AdicionarDados()}>Adicionar dados</Button>
             
    
                    <Button
                    onClick={()=>SaveData()}
                    disabled={loader?true:false}>
                    {loader ? <Spinner />: "Salvar Escola"}    
                    </Button>

                </HStack>

            </CardContainer>
            <SchoolDataModal
            isOpen={isOpen}
            onClose={onClose}
            transferir={(dados,meio,final)=>(
              setDados(dados),
              setGetHora(meio),
              setWeekendHora(final)
            )}/>
        </DashboardLayout>
   
    )

}