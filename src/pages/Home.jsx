import React from 'react'
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import Brands from '../components/Brands.jsx'
import { Badge } from "@/components/ui/badge"
import { useTranslation } from "react-i18next";
import TabsContainer from '@/components/TabsContainer.jsx';
import Games from '@/components/tabs/Games'
import Projects from '@/components/tabs/Projects'
import { MorphingText } from "@/components/ui/morphing-text"

function Home() {
    
    const { t } = useTranslation();
    
    const tabs = [
        { label: t("tabstitles.projects"), content: <Projects/> },
        { label: t("tabstitles.games"), content: <Games /> },
    ];

    return (
        <Grid container direction="column" spacing={2} justifyContent="center" justifyItems={'center'} alignItems="center" style={{ minHeight: '100vh', width: '100vw', boxSizing:{xs:'border-box',md:''}, margin: 0, padding: {xs:'1em',md:0} }} className='bg-gradient-to-t from-[#0f172a]  to-[#334155]'>

            <Grid container direction='row' gap={3} width={{sx:'90%',md:'40%'}} alignItems={'center'} justifyContent={'center'} >
                <Grid sx={{ width: {xs:'80px',md:'100px'}, height: {xs:'80px',md:'100px'}, borderRadius: '50%', borderColor: 'white', overflow: 'hidden', borderInlineWidth: 'medium' }} className='shadow-xl shadow-indigo-500/50 bg-slate-800'>
                    <img draggable="false" src="perfil.avif" alt="Yeicot Perfil" style={{ width: '100%', height: '100%', objectFit: 'cover', marginTop: '17px', marginLeft: '10px', userSelect: "none" }} />
                </Grid>
                <Grid container direction='column' alignItems='start' sx={{ marginTop: '-0.5em' }} width={{xs:'60%',md:'60%'}} >
                    <Typography fontSize={{xs:'20px',md:'30px'}} component="h2" fontFamily={'Pixelify Sans'} style={{ color: '#fff', marginBottom: '-0.5em' }}>
                        Yeicot Sarmiento Polo
                    </Typography>
                    <Grid container direction='row' gap={1}>
                        <Badge variant="secondary">
                            <Typography fontFamily={'sans-serif'} fontSize={'12px'}> {t('firstcase')} </Typography>
                        </Badge>
                        <Badge variant="default">
                            <Typography fontFamily={'sans-serif'} fontSize={'12px'}> {t('secondcase')} </Typography>
                        </Badge>
                    </Grid>
                    <Typography variant="body1" textAlign={'left'} style={{ color: '#fff' }}>
                        {t('presentation')}
                    </Typography>
                </Grid>
            </Grid>
            <Brands />
            
            <Grid container direction={'column'} justifyContent={'center'} alignItems={'center'} width={{xs:'90%',md:'40%'}} minHeight={'10vh'} >
                <MorphingText texts={[t("titlemorphtabs.t1"), t("titlemorphtabs.t2"),t("titlemorphtabs.t3"),t("titlemorphtabs.t4"),t("titlemorphtabs.t5")]} ></MorphingText>
                <TabsContainer tabs={ tabs} />
            </Grid>

        </Grid>
    )
}

export default Home