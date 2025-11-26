import { Tabs, Tab, Box } from "@mui/material";
import { useState } from "react";

export default function TabsContainer({ tabs }) {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <Box>
      <Tabs value={value} onChange={handleChange}>
        {tabs.map((tab, index) => (
          <Tab key={index} label={tab.label} sx={{color:'white'}}/>
        ))}
      </Tabs>

      <Box sx={{ mt: 2 }}>
        {tabs[value]?.content}
      </Box>
    </Box>
  );
}
