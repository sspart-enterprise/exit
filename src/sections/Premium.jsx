import { useRef, useState } from 'react';
import { Alert, Box, Button, Container, Link, MenuItem, TextField, Typography } from '@mui/material';
import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { send, validEmail, validPhone } from '../api';
import BotTrap from '../components/BotTrap';
import { Door, Rooms, carved, midnight } from '../components/House';
import { company } from '../config';
import { ink } from '../theme';
import { gold } from './PremiumInvite';

const rooms = [
  ['The Desk', 'Speak directly to the people who trade. Ask what they are doing today and why.'],
  ['The Strategy Table', 'Have a say in the strategy. You hear the thinking before a decision is made, and you add yours.'],
  ['The Review Room', 'Sit down with us in private, at regular reviews, and go through the results, good and bad.'],
  ['The Glass Wall', 'See everything done with your money: the positions, the charges and the result.'],
];
const steps = [
  ['Ask for a meeting', 'Send the form below. We call you to fix a time.'],
  ['Meet us in private', 'Tell us what you want. Ask us anything, including what can go wrong.'],
  ['Read the terms', 'You get them in writing. Take them to your own lawyer and adviser.'],
  ['Decide', 'Say yes, or say no. Nothing starts until you sign.'],
];
const amounts = ['Up to ₹1 crore', '₹1 crore to ₹5 crore', '₹5 crore to ₹10 crore', '₹10 crore to ₹20 crore'];
const empty = { name: '', mobile: '', email: '', city: '', amount: '', message: '', website: '' };
const soft = '#C9DAF2';
const title = { fontFamily: carved, fontWeight: 400, letterSpacing: '-0.01em' };
const heading = { ...title, fontSize: { xs: '2.3rem', md: '3.6rem' } };
const toForm = () => document.getElementById('request')?.scrollIntoView();

// Where you look through the door; the rooms and the keyhole share it, so one opens exactly onto the other.
const eye = { position: 'absolute', left: { xs: '50%', md: '73%' }, top: { xs: '71%', md: '49%' }, '--u': { xs: 'min(32vw, 17svh)', md: 'min(17vw, 31svh)' } };
const fill = { position: 'absolute', inset: 0, overflow: 'hidden' };
const words = { position: 'absolute', inset: 0, display: 'flex', alignItems: { xs: 'flex-start', md: 'center' }, pt: { xs: '104px', md: '40px' } };

const Welcome = () => (
  <Container maxWidth="xl">
    <Box sx={{ maxWidth: { xs: 'none', md: '56%' } }}>
      <Typography variant="h1" sx={{ ...title, lineHeight: 1.02, fontSize: { xs: 'clamp(2.5rem, 11.5vw, 4rem)', md: 'clamp(4rem, 6.3vw, 7.2rem)' } }}>
        Welcome to the House of Wonderland
        <Box component="span" sx={{ display: 'block', mt: '0.35em', fontSize: '0.42em', color: soft }}>with Exit</Box>
      </Typography>
      <Button size="large" variant="contained" onClick={toForm} sx={{ ...gold, mt: { xs: 3, md: 5 } }}>Request a private meeting</Button>
    </Box>
  </Container>
);
const Inside = () => (
  <Container maxWidth="xl">
    <Box sx={{ maxWidth: { xs: 'none', md: '43%' } }}>
      <Typography variant="h2" sx={{ ...title, lineHeight: 1.08, fontSize: { xs: '2.1rem', md: 'clamp(2.8rem, 4vw, 4.4rem)' } }}>Invest up to ₹20 crore, and take your place in the house.</Typography>
      <Typography sx={{ mt: { xs: 1.5, md: 3 }, maxWidth: 480, fontSize: { xs: 16, md: 20 }, lineHeight: 1.6, color: soft }}>
        You share the profit and you share the loss. In return you are close to the work, not waiting for a statement.
      </Typography>
    </Box>
  </Container>
);

const ramp = (v, from, to) => Math.min(Math.max((v - from) / (to - from), 0), 1);

// The keyhole grows as you scroll until you are through it. With reduced motion the two views simply follow one another.
function Arrival() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const scale = useTransform(p, (v) => 42 ** Math.min(v / 0.72, 1));
  const walk = useTransform(p, (v) => 0.42 + 0.58 * Math.min(v / 0.72, 1) ** 2);
  const door = useTransform(p, (v) => 1 - ramp(v, 0.6, 0.72));
  const before = useTransform(p, (v) => 1 - ramp(v, 0.04, 0.2));
  const after = useTransform(p, (v) => ramp(v, 0.62, 0.78));
  const gone = useTransform(before, (v) => (v === 0 ? 'hidden' : 'visible'));

  if (reduce) {
    return (
      <Box sx={{ bgcolor: midnight, color: '#fff' }}>
        <Box component="section" sx={{ position: 'relative', height: '100svh', minHeight: 620 }}>
          <Box sx={fill}><Box sx={eye}><Box sx={{ position: 'absolute', transform: 'scale(.42)' }}><Rooms /></Box><Door /></Box></Box>
          <Box sx={words}><Welcome /></Box>
        </Box>
        <Box component="section" sx={{ position: 'relative', height: '100svh', minHeight: 620 }}>
          <Box sx={fill}><Box sx={eye}><Rooms /></Box></Box>
          <Box sx={words}><Inside /></Box>
        </Box>
      </Box>
    );
  }
  return (
    <Box ref={ref} component="section" sx={{ position: 'relative', height: '280vh', bgcolor: midnight, color: '#fff' }}>
      <Box sx={{ position: 'sticky', top: 0, height: '100svh', minHeight: 560, overflow: 'hidden' }}>
        <Box sx={fill}>
          <Box sx={eye}>
            <m.div style={{ position: 'absolute', scale: walk }}><Rooms /></m.div>
            <m.div style={{ position: 'absolute', scale, opacity: door }}><Door /></m.div>
          </Box>
        </Box>
        <Box component={m.div} style={{ opacity: after }} sx={{ ...words, pointerEvents: 'none' }}><Inside /></Box>
        <Box component={m.div} style={{ opacity: before, visibility: gone }} sx={words}><Welcome /></Box>
      </Box>
    </Box>
  );
}

// The house drawn as a floor plan: thick lines are walls, the gaps are open doorways.
const wallLine = `3px solid ${ink}`;
const gap = (sx) => ({ content: '""', position: 'absolute', bgcolor: '#fff', ...sx });
function FloorPlan() {
  return (
    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 5, md: 8 }, border: wallLine, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '7fr 5fr' } }}>
      {rooms.map(([name, text], i) => {
        const right = i % 2 === 1, low = i > 1;
        return (
          <Box component="li" key={name} sx={{
            position: 'relative', p: { xs: 3.5, md: 6 }, pb: { xs: 6, md: 11 },
            borderTop: { xs: i ? wallLine : 0, md: low ? wallLine : 0 }, borderLeft: { md: right ? wallLine : 0 },
            '&::before': gap({ top: '-3px', height: '3px', width: { xs: 64, md: 92 }, right: { xs: 36, md: 72 }, display: { xs: i ? 'block' : 'none', md: low ? 'block' : 'none' } }),
            '&::after': gap({ left: '-3px', width: '3px', height: 92, bottom: 44, display: { xs: 'none', md: right ? 'block' : 'none' } }),
          }}>
            <Typography variant="h3" sx={{ ...title, fontSize: { xs: 28, md: 38 } }}>{name}</Typography>
            <Typography color="text.secondary" sx={{ mt: 1.25, maxWidth: 440, fontSize: { xs: 17, md: 18 }, lineHeight: 1.65 }}>{text}</Typography>
          </Box>
        );
      })}
    </Box>
  );
}

function Request() {
  const [f, setF] = useState(empty);
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState('idle'); // idle, sending, done
  const [problem, setProblem] = useState('');
  const errors = {
    name: f.name.trim().length < 2 && 'Please enter your name',
    mobile: !validPhone(f.mobile) && 'Enter a valid mobile number',
    email: !validEmail(f.email) && 'Enter a valid email',
    city: !f.city.trim() && 'Tell us your city',
    amount: !f.amount && 'Choose the closest one',
  };
  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (Object.values(errors).some(Boolean) || state === 'sending') return;
    setState('sending');
    const failed = await send('premium-enquiries', f);
    setProblem(failed ?? '');
    setState(failed ? 'idle' : 'done');
  };
  const field = (k) => ({
    value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }), error: touched && !!errors[k], helperText: touched && errors[k],
  });
  const wide = { gridColumn: { sm: '1 / -1' } };

  return (
    <Box sx={{ p: { xs: 3, md: 5 }, bgcolor: '#fff', color: ink }}>
      <Box role="status">
        {state === 'done' && (<>
          <Typography variant="h3" sx={{ ...title, fontSize: { xs: 28, md: 34 } }}>We’ve got your request.</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>We’ll call you on {f.mobile} to fix a time. We’ve also sent a confirmation to {f.email}. If it isn’t there in a few minutes, look in spam.</Typography>
        </>)}
      </Box>
      {state !== 'done' && (
        <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr 1fr' } }}>
          <TextField label="Full name" required autoComplete="name" {...field('name')} slotProps={{ htmlInput: { maxLength: 100 } }} />
          <TextField label="Mobile" required type="tel" autoComplete="tel" {...field('mobile')} />
          <TextField label="Email" required type="email" autoComplete="email" {...field('email')} slotProps={{ htmlInput: { maxLength: 254 } }} />
          <TextField label="City" required autoComplete="address-level2" {...field('city')} slotProps={{ htmlInput: { maxLength: 60 } }} />
          <TextField select label="Amount you have in mind" required {...field('amount')} sx={wide}>
            {amounts.map((a) => <MenuItem key={a} value={a}>{a}</MenuItem>)}
          </TextField>
          <TextField label="Message (optional)" multiline minRows={3} {...field('message')} sx={wide} slotProps={{ htmlInput: { maxLength: 2000 } }} />
          <BotTrap value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
          {problem && <Alert severity="error" sx={wide}>{problem}</Alert>}
          <Button type="submit" size="large" variant="contained" disabled={state === 'sending'} sx={{ ...wide, justifySelf: { sm: 'start' } }}>{state === 'sending' ? 'Sending…' : 'Request a private meeting'}</Button>
          <Typography variant="caption" color="text.secondary" sx={wide}>
            By sending this you agree that Exit may use these details to contact you about a meeting, as set out in our <Link href="#/privacy">Privacy policy</Link>.
          </Typography>
        </Box>
      )}
    </Box>
  );
}

const half = { p: { xs: 3.5, sm: 6, lg: 10 }, py: { xs: 8, md: 14 } };
const halfText = { mt: 2.5, maxWidth: 460, fontSize: { xs: 17, md: 20 }, lineHeight: 1.65 };

// The premium clientele page, at #/premium.
export default function Premium() {
  return (
    <main>
      <Arrival />

      <Box component="section" sx={{ py: { xs: 10, md: 18 } }}>
        <Container maxWidth="xl">
          <Typography variant="h2" sx={heading}>Every room is open to you</Typography>
          <FloorPlan />
        </Container>
      </Box>

      {/* Risk and reward get the same space and the same size of type, on purpose. */}
      <Box component="section" aria-label="Profit and loss" sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' } }}>
        <Box sx={{ ...half, bgcolor: '#F2D9A0', color: ink }}>
          <Typography variant="h2" sx={heading}>When there is profit, you share it.</Typography>
          <Typography sx={halfText}>Your share follows the actual result, as set out in your written agreement. It can be different every time, and there may be none.</Typography>
        </Box>
        <Box sx={{ ...half, bgcolor: ink, color: '#fff' }}>
          <Typography variant="h2" sx={heading}>When there is a loss, you share it.</Typography>
          <Typography sx={halfText}>You can lose some or all of what you invest. Nothing is guaranteed. Come in only with money you can afford to put at risk.</Typography>
        </Box>
      </Box>

      <Box component="section" sx={{ py: { xs: 10, md: 18 } }}>
        <Container maxWidth="xl">
          <Typography variant="h2" sx={heading}>How it begins</Typography>
          <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 4, md: 7 }, display: 'grid', gap: { xs: 4, md: 5 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}>
            {steps.map(([s, t], i) => (
              <Box component="li" key={s}>
                <Typography variant="h3" sx={{ ...title, fontSize: { xs: 25, md: 28 } }}>{i + 1}. {s}</Typography>
                <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 380, fontSize: 17, lineHeight: 1.65 }}>{t}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box id="request" component="section" sx={{ py: { xs: 9, md: 15 }, bgcolor: midnight, color: '#fff', scrollMarginTop: 64 }}>
        <Container maxWidth="xl" sx={{ display: 'grid', gap: { xs: 4, md: 10 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '5fr 7fr' } }}>
          <Box>
            <Typography variant="h2" sx={heading}>Request a private meeting</Typography>
            <Typography sx={{ mt: 2, maxWidth: 420, fontSize: { xs: 17, md: 19 }, lineHeight: 1.65, color: soft }}>
              Prefer to talk first? Call <Link href={`tel:${company.phone.replace(/\s/g, '')}`} color="inherit" sx={{ whiteSpace: 'nowrap' }}>{company.phone}</Link>.
            </Typography>
            <Typography variant="body2" sx={{ mt: 3, maxWidth: 420, lineHeight: 1.7, color: soft }}>
              This page is not an offer or an invitation to invest, and sending the form commits nobody to anything. Terms exist only in a signed agreement, and depend on eligibility and the law. Please read our <Link href="#/risk" color="inherit">Risk disclosure</Link>.
            </Typography>
          </Box>
          <Request />
        </Container>
      </Box>
    </main>
  );
}
