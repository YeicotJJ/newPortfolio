import React from 'react'
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Brands from '../components/Brands.jsx'
import { Badge } from "@/components/ui/badge"

function Home() {
    return (
        <Grid container direction="column" spacing={2} justifyContent="center" alignItems="center" style={{ minHeight: '100vh', width: '100vw', margin: 0, padding: 0 }} className='bg-gradient-to-t from-[#0f172a]  to-[#334155]'>

            <Grid container direction='row' gap={3} >
                <Grid sx={{ width: '100px', height: '100px', borderRadius: '50%', borderColor: 'white', overflow: 'hidden', borderInlineWidth: 'medium' }} className='shadow-xl shadow-indigo-500/50 bg-slate-800'>
                    <img draggable="false" src="perfil.avif" alt="Yeicot Perfil" style={{ width: '100%', height: '100%', objectFit: 'cover', marginTop: '17px', marginLeft: '10px', userSelect: "none" }} />
                </Grid>
                <Grid container direction='column' alignItems='start' sx={{ marginTop: '-0.5em' }} >
                    <Typography variant="h4" component="h2" fontFamily={'Pixelify Sans'} style={{ color: '#fff', marginBottom: '-0.5em' }}>
                        Yeicot Sarmiento Polo
                    </Typography>
                    <Grid container direction='row' gap={1}>
                        <Badge variant="secondary">
                            <Typography fontFamily={'sans-serif'} fontSize={'12px'}> Front-end Web </Typography>
                        </Badge>
                        <Badge variant="default">
                            <Typography fontFamily={'sans-serif'} fontSize={'12px'}> Fullstack Móvil </Typography>
                        </Badge>
                    </Grid>
                    <Typography variant="body1" style={{ color: '#fff' }}>
                        This is a showcase of my work and skills. Feel free to explore!
                    </Typography>
                </Grid>
            </Grid>
            <Brands />

        </Grid>
    )
}

export default Home