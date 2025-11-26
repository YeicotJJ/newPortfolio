import { Select, MenuItem, Grid } from "@mui/material";
import i18n from "@/lib/i18n.js";
import { useState } from "react";
import LanguageIcon from '@mui/icons-material/Language';

export default function LanguageSelect() {

  const savedLang = localStorage.getItem("lang") || "en";
  const [lang, setLang] = useState(savedLang);

  const handleChange = (event) => {
    const newLang = event.target.value;
    setLang(newLang);
    i18n.changeLanguage(newLang);
    localStorage.setItem("lang", newLang);
  };

  return (
    <Grid container justifyContent={'center'} alignItems={'center'} spacing={1}>
      <LanguageIcon sx={{display:{xs:'block',md:'block'}}}/>
      <Select
      value={lang}
      onChange={handleChange}
      size="small"
        sx={{ background: 'white', width: { xs:'64px', md: 'auto' } }}
      >
        <MenuItem value="es"> <span class="fi fi-es" ></span> ES</MenuItem>
        <MenuItem value="en"> <span class="fi fi-us" ></span> EN</MenuItem>
    </Select>
    </Grid>
  );
}
