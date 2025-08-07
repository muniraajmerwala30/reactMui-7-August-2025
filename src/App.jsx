
import { Box, Grid } from '@mui/material'
import './App.css'
import Header from './components/Header'
import Aside from './components/Aside'
import Section from './components/Section'
import Footer from './components/Footer'

function App() {
  
  return (
    <>
     <Header/>
     <Box className="a_tbdr a_common"  component="main" sx={{minHeight:'450px',marginBottom:'10px'}}>
       <Grid container spacing={2} >
         <Aside />
         <Section/>
         
       </Grid>
      
     </Box>
     <Footer />
     
     
     
    </>
  )
}

export default App
