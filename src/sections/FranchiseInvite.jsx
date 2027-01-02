import { Box, Button, Container, Typography } from '@mui/material';
import { ink, navy } from '../theme';

// The board over the door, with the partner's own town on it.
export function Signboard({ town }) {
  return (
    <Box sx={{ borderRadius: 8, bgcolor: navy, px: { xs: 2.5, md: 5 }, pt: { xs: 5, md: 7 }, pb: { xs: 6, md: 9 } }}>
      <Box sx={{ minHeight: { xs: 190, md: 250 }, p: { xs: 3, md: 4.5 }, borderRadius: 2, bgcolor: '#fff', boxShadow: '0 34px 40px -22px rgba(0,0,0,.6)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 3 }}>
        <Box component="img" src="media/exit-wordmark.svg" alt="exit." sx={{ height: { xs: 34, md: 46 }, alignSelf: 'flex-start' }} />
        <Typography component="p" sx={{ fontSize: town.length > 14 ? { xs: 28, md: 38 } : { xs: 38, md: 58 }, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.05, overflowWrap: 'anywhere', color: town ? ink : 'rgba(10,24,48,.38)' }}>
          {town || 'Your town'}
        </Typography>
      </Box>
    </Box>
  );
}

export default function FranchiseInvite() {
  return (
    <Box id="partner" component="section" sx={{ py: { xs: 10, md: 16 }, scrollMarginTop: 64 }}>
      <Container maxWidth="xl" sx={{ display: 'grid', gap: { xs: 5, md: 10 }, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' } }}>
        <Box>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.1rem', sm: '2.6rem', md: '3.25rem' } }}>Open an Exit office in your town.</Typography>
          <Typography color="text.secondary" sx={{ mt: 2, mb: 4, maxWidth: 520, fontSize: { xs: 17, md: 19 }, lineHeight: 1.65 }}>
            We’re looking for franchise partners. You know the people in your town; we bring the services, the training and the systems behind them.
          </Typography>
          <Button size="large" variant="contained" href="#/franchise">See how the franchise works</Button>
        </Box>
        <Signboard town="" />
      </Container>
    </Box>
  );
}
