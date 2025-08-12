import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Grid from '@mui/material/Grid';
import RainbowButton from './magicui/rainbow-button.tsx';

function Header() {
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
                <Grid container direction='row' gap={2} sx={{ height: '5vh', width: '30vw' }}>
                    <img src='./Logo.svg' alt='Logo de la letra "Y"' className='w-auto h-full object-cover'></img>
                    <span className="text-xl font-bold text-white-800">Portafolio : Yeicot Sarmiento</span>
                </Grid>
                <RainbowButton>
                    Contáctame {'>>'}
                </RainbowButton>
            </Toolbar>
        </AppBar>
    );
};

export default Header;