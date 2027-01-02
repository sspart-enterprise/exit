import { useState } from 'react';
import { AppBar, Toolbar, Box, Button, IconButton, Drawer, List, ListItemButton, ListItemText, Container, useScrollTrigger } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { midnight } from '../components/House';
import { ink } from '../theme';
import { company, tradeLive, tradeOpen } from '../config';

export const links = [
  ...(tradeLive ? [['Funded Account', '#funded']] : []),
  ['Our Model', '#model'],
  ['Services', '#services'],
  ['Why Exit', '#why'],
  ['SIP Calculator', '#calculator'],
  ['Risk Check', '#risk'],
  ['Offices', '#offices'],
  ['Premium', '#/premium'],
  ['Franchise', '#/franchise'],
  ['Contact', '#contact'],
];

// dark: the premium page opens on a dark scene, so the bar is light on dark there
export default function Nav({ dark, action: { label: actionLabel, ...action } }) {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 24 });

  return (
    <AppBar
      elevation={0}
      sx={{
        top: 0, color: dark ? '#fff' : ink, bgcolor: scrolled ? (dark ? midnight : '#fff') : 'transparent',
        borderBottom: '1px solid', borderColor: scrolled ? 'rgba(18,40,74,.1)' : 'transparent',
        transition: 'background-color .3s ease, border-color .3s ease',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ height: { xs: 64, md: 76 } }}>
          <Box component="a" href="#top" sx={{ display: 'flex' }} aria-label={`${company.name}, home`}>
            <Box component="img" src="media/exit-wordmark.svg" alt="exit." sx={{ height: { xs: 27, md: 31 }, display: "block", filter: dark ? 'brightness(0) invert(1)' : 'none' }} />
          </Box>
          <Box sx={{ flex: 1 }} />
          <Box sx={{ display: { xs: 'none', lg: 'flex' }, gap: 0.5, mr: 2 }}>
            {links.map(([label, href]) => (
              <Button key={href} href={href} color="inherit" sx={{ fontWeight: 500, fontSize: { lg: 13.5, xl: 14 }, px: { lg: 0.75, xl: 1.5 }, minWidth: 0, whiteSpace: 'nowrap', '&:hover': { bgcolor: 'rgba(18,40,74,.05)' } }}>
                {label}
              </Button>
            ))}
          </Box>
          {/* phones have the same button in the bar at the bottom until Exit Trade opens */}
          <Button variant="contained" {...action} sx={{ display: { xs: tradeOpen ? 'inline-flex' : 'none', sm: 'inline-flex' }, py: 1, px: { xs: 2, sm: 3 }, whiteSpace: 'nowrap', flexShrink: 0, ...(dark && { bgcolor: '#fff', color: ink, '&:hover': { bgcolor: '#C9DAF2' } }) }}>
            {actionLabel}
          </Button>
          <IconButton sx={{ display: { lg: 'none' }, ml: 1, color: 'inherit' }} onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} slotProps={{ paper: { sx: { width: '82vw', maxWidth: 340, display: 'flex', flexDirection: 'column' } } }}>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1.5 }}>
          <IconButton onClick={() => setOpen(false)} aria-label="Close menu"><CloseIcon /></IconButton>
        </Box>
        <List sx={{ px: 2 }}>
          {links.map(([label, href]) => (
            <ListItemButton key={href} component="a" href={href} onClick={() => setOpen(false)} sx={{ borderBottom: '1px solid rgba(18,40,74,.1)', py: 2 }}>
              <ListItemText primary={label} slotProps={{ primary: { sx: { fontSize: 20, fontWeight: 500, color: ink } } }} />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ p: 3, mt: 'auto' }}>
          <Button fullWidth variant="contained" href={action.href} onClick={() => { setOpen(false); action.onClick?.(); }}>{actionLabel}</Button>
        </Box>
      </Drawer>
    </AppBar>
  );
}
