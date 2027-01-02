import { Box, Button, Container, Typography } from '@mui/material';
import { Door, Rooms, carved, lamp, midnight } from '../components/House';
import { ink } from '../theme';

export const gold = { bgcolor: lamp, color: ink, '&:hover, &:focus-visible': { bgcolor: '#FFF0CC' } };

export default function PremiumInvite() {
  return (
    <Box id="premium" component="section" sx={{ position: 'relative', overflow: 'hidden', bgcolor: midnight, color: '#fff', py: { xs: 10, md: 20 }, scrollMarginTop: 64 }}>
      <Box sx={{ position: 'absolute', left: { xs: '50%', md: '76%' }, top: { xs: 'auto', md: '50%' }, bottom: { xs: 190, md: 'auto' }, '--u': { xs: '130px', md: '190px' } }}>
        {/* a smaller house, so the keyhole shows the rooms in full */}
        <Box sx={{ position: 'absolute', transform: 'scale(.42)' }}><Rooms /></Box>
        <Door />
      </Box>
      <Container maxWidth="xl" sx={{ position: 'relative', pb: { xs: 42, md: 0 } }}>
        <Box sx={{ maxWidth: 620 }}>
          <Typography variant="h2" sx={{ fontFamily: carved, fontWeight: 400, letterSpacing: '-0.01em', fontSize: { xs: '2.5rem', sm: '3.1rem', md: '4.2rem' } }}>Some investors want a seat at the table.</Typography>
          <Typography sx={{ mt: 2.5, mb: 4, maxWidth: 520, fontSize: { xs: 17, md: 19 }, lineHeight: 1.65, color: '#C9DAF2' }}>
            The House of Wonderland is for people who invest up to ₹20 crore with Exit, share the profit and the loss, and stay closely involved.
          </Typography>
          <Button size="large" variant="contained" href="#/premium" sx={gold}>Step inside</Button>
        </Box>
      </Container>
    </Box>
  );
}
