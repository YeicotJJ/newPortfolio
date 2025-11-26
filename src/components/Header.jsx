import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import RainbowButton from './magicui/rainbow-button.tsx';
import { useTranslation } from "react-i18next";
import LanguageSelect from '@/components/ui/LanguageSelect.jsx';

function Header() {
    
    const { t } = useTranslation();
    
    return (
        <AppBar
            position="sticky"
            elevation={0}
            className="bg-white/30 backdrop-blur-md shadow-none"
            sx={{
                position: 'absolute',
                background: 'rgba(7, 8, 31, 0.53)',
                backdropFilter: 'blur(10px)',
                boxShadow: 'none',
                zIndex: '2'
            }}
        >
            <Toolbar className="flex justify-between items-center px-6 shadow-xl">
                <Grid container direction='row' gap={2} sx={{ height: '5vh', width: '30%' }}>
                    <img src='./Logo.svg' alt='Logo de la letra "Y"' className='w-auto h-full object-cover'></img>
                    <Typography
                        sx={{
                            fontWeight: "bold",
                            fontSize: { xs: "0.8rem", md: "1.5rem" },
                            color: "white",
                            display:{xs:'none',md:'block'},
                            fontFamily:"Pixelify Sans",
                        }}
                    >
                        {t("portfolio")}
                    </Typography>
                </Grid>
                <Grid container spacing={2} width={'70%'} justifyContent={'end'}>
                    <LanguageSelect/>
                <RainbowButton
                    onClick={() =>
                        window.open(
                        "https://wa.me/51932438191?text=Hola%20Yeicot%2C%20vengo%20de%20ver%20tu%20portafolio%20y%20estoy%20interesado",
                        "_blank"
                        )
                    }
                    className={'width'}
                >
                    {t("contact")} {'>'}
                </RainbowButton>
                </Grid>
            </Toolbar>
        </AppBar>
    );
};

export default Header;