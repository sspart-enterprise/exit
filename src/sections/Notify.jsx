import { useState } from 'react';
import { Alert, Box, Button, Container, Link, TextField, Typography } from '@mui/material';
import { send, validEmail, validPhone } from '../api';
import BotTrap from '../components/BotTrap';
import { ink } from '../theme';

const empty = { name: '', email: '', mobile: '', website: '' };

// The launch list: one form, and every "Get notified" button in the funded account section leads here.
export default function Notify() {
  const [f, setF] = useState(empty);
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState('idle'); // idle, sending, done
  const [problem, setProblem] = useState('');
  const errors = {
    name: f.name.trim().length < 2 && 'Please enter your name',
    email: !validEmail(f.email) && 'Enter a valid email',
    mobile: f.mobile.trim() && !validPhone(f.mobile) && 'Enter a valid mobile number, or leave it empty',
  };
  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (Object.values(errors).some(Boolean) || state === 'sending') return;
    setState('sending');
    const failed = await send('launch-signups', f);
    setProblem(failed ?? '');
    setState(failed ? 'idle' : 'done');
  };
  const field = (k) => ({
    value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }), error: touched && !!errors[k], helperText: touched && errors[k],
  });

  return (
    <Box id="notify" component="section" sx={{ py: { xs: 9, md: 14 }, bgcolor: ink, color: '#fff', scrollMarginTop: 64 }}>
      <Container maxWidth="xl" sx={{ display: 'grid', gap: { xs: 5, md: 10 }, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '6fr 5fr' } }}>
        <Box>
          <Typography variant="h2" sx={{ fontSize: { xs: '2.3rem', md: '3.8rem' } }}>Be there when it starts.</Typography>
          <Typography sx={{ mt: 2.5, maxWidth: 480, fontSize: { xs: 17, md: 19 }, lineHeight: 1.65, color: '#C9DAF2' }}>
            Funded account is starting soon. Leave your details and we’ll send you how it works now, and one email the day you can start.
          </Typography>
        </Box>
        <Box sx={{ p: { xs: 3, md: 4.5 }, borderRadius: 6, bgcolor: '#fff', color: ink }}>
          <Box role="status">
            {state === 'done' && (<>
              <Typography variant="h3" sx={{ fontSize: { xs: 24, md: 28 } }}>You’re on the list.</Typography>
              <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>Check your inbox: we’ve sent you how the funded account works. If it isn’t there in a few minutes, look in spam.</Typography>
            </>)}
          </Box>
          {state !== 'done' && (
            <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 2.5 }}>
              <TextField label="Name" required autoComplete="name" {...field('name')} slotProps={{ htmlInput: { maxLength: 100 } }} />
              <TextField label="Email" required type="email" autoComplete="email" {...field('email')} slotProps={{ htmlInput: { maxLength: 254 } }} />
              <TextField label="Mobile (optional)" type="tel" autoComplete="tel" {...field('mobile')} />
              <BotTrap value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
              {problem && <Alert severity="error">{problem}</Alert>}
              <Button type="submit" size="large" variant="contained" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Get notified'}</Button>
              <Typography variant="caption" color="text.secondary">
                We’ll use these only to tell you about Exit Trade. You can leave the list any time. <Link href="#/privacy">Privacy policy</Link>
              </Typography>
            </Box>
          )}
        </Box>
      </Container>
    </Box>
  );
}
