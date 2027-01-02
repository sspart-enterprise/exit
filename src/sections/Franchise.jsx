import { useRef, useState } from 'react';
import { Alert, Box, Button, Container, Link, MenuItem, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/CheckCircleRounded';
import { send, validEmail, validPhone } from '../api';
import BotTrap from '../components/BotTrap';
import { company, interests } from '../config';
import { accent, ink, mist } from '../theme';
import { Signboard } from './FranchiseInvite';

const services = [...interests.filter((i) => i !== 'Something else'), 'Funded trading accounts'];
const provides = [
  ['Training', 'We teach you and your staff our services, how to explain risk, and how to look after a client.'],
  ['Help with clients', 'Our team supports you through a client’s paperwork, KYC and agreement.'],
  ['The partner portal', 'See your clients, their accounts and their payouts in one place, on your phone or computer.'],
  ['The Exit name', 'Signboard designs, brochures and digital material, ready to use.'],
  ['A person to call', 'One contact at Exit who knows you and your office.'],
];
const suits = [
  'You are known and trusted in your town',
  'You have worked with clients, in finance or in your own business',
  'You have a place for an office, or can find one',
  'You will tell people about the risk as plainly as the benefit',
];
const steps = [
  ['Apply', 'Send the form below. It takes two minutes.'],
  ['We call you', 'We learn about you and your town, and answer your questions.'],
  ['We meet', 'We go through the investment, the terms and what you need to qualify.'],
  ['We sign', 'You get everything in a written agreement before you commit to anything.'],
  ['You open', 'We train you and help you get the office ready.'],
];
const faq = [
  ['How much do I need to invest?', 'It depends on your town and the office. We’ll go through it with you on the call, before you decide anything.'],
  ['How do I earn?', 'Partners and Exit share income under a written agreement. We’ll explain the terms on the call. Income isn’t guaranteed.'],
  ['Do I need experience in finance?', 'It helps, but tell us about yourself either way. Some services need a registration or a certificate, and we’ll tell you which ones apply.'],
  ['Can I apply for a town where Exit already has an office?', 'Yes. Tell us the area you have in mind and we’ll talk about it.'],
  ['Does applying commit me to anything?', 'No. It only asks us to call you.'],
];
const backgrounds = ['Insurance or mutual fund agent', 'Stock market or broking', 'Banking or finance', 'Business owner', 'Salaried', 'Something else'];
const empty = { name: '', mobile: '', email: '', background: '', message: '', website: '' };
const heading = { fontSize: { xs: '1.9rem', md: '2.5rem' } };
const columns = { display: 'grid', gap: { xs: 4, md: 10 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '5fr 7fr' } };

function Apply({ town, setTown }) {
  const [f, setF] = useState(empty);
  const [touched, setTouched] = useState(false);
  const [state, setState] = useState('idle'); // idle, sending, done
  const [problem, setProblem] = useState('');
  const errors = {
    name: f.name.trim().length < 2 && 'Please enter your name',
    mobile: !validPhone(f.mobile) && 'Enter a valid mobile number',
    email: !validEmail(f.email) && 'Enter a valid email',
    town: !town.trim() && 'Tell us the town you have in mind',
    background: !f.background && 'Choose the closest one',
  };
  const submit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (Object.values(errors).some(Boolean) || state === 'sending') return;
    setState('sending');
    const failed = await send('franchise-enquiries', { ...f, town });
    setProblem(failed ?? '');
    setState(failed ? 'idle' : 'done');
  };
  const field = (k) => ({
    value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }), error: touched && !!errors[k], helperText: touched && errors[k],
  });
  const wide = { gridColumn: { sm: '1 / -1' } };

  return (
    <Box sx={{ p: { xs: 3, md: 5 }, borderRadius: 6, bgcolor: '#fff', color: ink }}>
      <Box role="status">
        {state === 'done' && (<>
          <Typography variant="h3" sx={{ fontSize: { xs: 24, md: 28 } }}>We’ve got your application.</Typography>
          <Typography color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.7 }}>Our team will call you on {f.mobile}. We’ve also sent a confirmation to {f.email}. If it isn’t there in a few minutes, look in spam.</Typography>
        </>)}
      </Box>
      {state !== 'done' && (
        <Box component="form" noValidate onSubmit={submit} sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr 1fr' } }}>
          <TextField label="Full name" required autoComplete="name" {...field('name')} slotProps={{ htmlInput: { maxLength: 100 } }} />
          <TextField label="Mobile" required type="tel" autoComplete="tel" {...field('mobile')} />
          <TextField label="Email" required type="email" autoComplete="email" {...field('email')} slotProps={{ htmlInput: { maxLength: 254 } }} />
          <TextField label="Town or area" required value={town} onChange={(e) => setTown(e.target.value)} error={touched && !!errors.town} helperText={touched && errors.town} slotProps={{ htmlInput: { maxLength: 60 } }} />
          <TextField select label="What do you do now?" required {...field('background')} sx={wide}>
            {backgrounds.map((b) => <MenuItem key={b} value={b}>{b}</MenuItem>)}
          </TextField>
          <TextField label="Message (optional)" multiline minRows={3} {...field('message')} sx={wide} slotProps={{ htmlInput: { maxLength: 2000 } }} />
          <BotTrap value={f.website} onChange={(e) => setF({ ...f, website: e.target.value })} />
          {problem && <Alert severity="error" sx={wide}>{problem}</Alert>}
          <Button type="submit" size="large" variant="contained" disabled={state === 'sending'} sx={{ ...wide, justifySelf: { sm: 'start' } }}>{state === 'sending' ? 'Sending…' : 'Apply for a franchise'}</Button>
          <Typography variant="caption" color="text.secondary" sx={wide}>
            By sending this you agree that Exit may use these details to contact you about a franchise, as set out in our <Link href="#/privacy">Privacy policy</Link>.
          </Typography>
        </Box>
      )}
    </Box>
  );
}

// The franchise page, at #/franchise. The town typed on the signboard carries into the form.
export default function Franchise() {
  const [town, setTown] = useState('');
  const form = useRef(null);
  const toForm = (e) => { e.preventDefault(); form.current.scrollIntoView(); };
  return (
    <main>
      <Box component="section" sx={{ pt: { xs: 13, md: 19 }, pb: { xs: 9, md: 14 } }}>
        <Container maxWidth="xl" sx={{ display: 'grid', gap: { xs: 5, md: 10 }, alignItems: 'center', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' } }}>
          <Box>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.6rem', md: '4.4rem' } }}>Put Exit on your street.</Typography>
            <Typography color="text.secondary" sx={{ mt: 2.5, maxWidth: 540, fontSize: { xs: 17, md: 20 }, lineHeight: 1.6 }}>
              Run an Exit office in your own town as a franchise partner. You look after the people; we bring the services, the training and the systems.
            </Typography>
            <Box component="form" onSubmit={toForm} sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 1.5, maxWidth: 540 }}>
              <TextField label="Which town?" value={town} onChange={(e) => setTown(e.target.value)} sx={{ flex: '1 1 220px' }} slotProps={{ htmlInput: { maxLength: 60 } }} />
              <Button type="submit" size="large" variant="contained">Apply for a franchise</Button>
            </Box>
          </Box>
          <Signboard town={town.trim()} />
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, md: 13 }, bgcolor: mist }}>
        <Container maxWidth="xl" sx={columns}>
          <Box>
            <Typography variant="h2" sx={heading}>What you can offer</Typography>
            <Typography color="text.secondary" sx={{ mt: 2, lineHeight: 1.7, maxWidth: 420 }}>The same services as every Exit office. Which ones you start with depends on your registrations, and we’ll agree them with you.</Typography>
          </Box>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, columnGap: 5, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr 1fr' } }}>
            {services.map((s) => <Box component="li" key={s} sx={{ py: 1.6, fontSize: { xs: 18, md: 21 }, fontWeight: 600, letterSpacing: '-0.015em', color: ink }}>{s}</Box>)}
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, md: 14 } }}>
        <Container maxWidth="xl">
          <Box sx={columns}>
            <Typography variant="h2" sx={heading}>What Exit gives you</Typography>
            <Box component="dl" sx={{ m: 0 }}>
              {provides.map(([t, d], i) => (
                <Box key={t} sx={{ display: 'grid', gap: { xs: 0.5, sm: 3 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '210px minmax(0, 1fr)' }, pt: i ? 2.5 : 0, pb: 2.5, borderTop: i ? '1px solid rgba(18,40,74,.12)' : 'none' }}>
                  <Typography component="dt" sx={{ fontWeight: 700, fontSize: 18, color: ink }}>{t}</Typography>
                  <Typography component="dd" color="text.secondary" sx={{ m: 0, lineHeight: 1.7 }}>{d}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
          <Box sx={{ ...columns, mt: { xs: 8, md: 12 } }}>
            <Typography variant="h2" sx={heading}>Who it suits</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 2 }}>
              {suits.map((s) => <Box component="li" key={s} sx={{ display: 'flex', gap: 1.5, fontSize: { xs: 17, md: 18 }, lineHeight: 1.5 }}><CheckIcon sx={{ color: accent, mt: '1px', flexShrink: 0 }} />{s}</Box>)}
            </Box>
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, md: 13 }, bgcolor: mist }}>
        <Container maxWidth="xl">
          <Typography variant="h2" sx={heading}>From application to opening day</Typography>
          <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: { xs: 4, md: 6 }, display: 'grid', gap: { xs: 3.5, md: 4 }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: '1fr 1fr', lg: 'repeat(5, 1fr)' } }}>
            {steps.map(([s, t], i) => (
              <Box component="li" key={s}>
                <Typography sx={{ fontWeight: 700, fontSize: 20, color: ink }}>{i + 1}. {s}</Typography>
                <Typography color="text.secondary" sx={{ mt: 0.75, lineHeight: 1.65 }}>{t}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      <Box component="section" sx={{ py: { xs: 9, md: 14 } }}>
        <Container maxWidth="xl">
          <Typography variant="h2" sx={{ ...heading, mb: 3 }}>Questions people ask</Typography>
          {faq.map(([q, a]) => (
            <Box component="details" key={q} name="franchise-faq" sx={{ borderTop: '1px solid rgba(18,40,74,.14)', '&[open] summary svg': { transform: 'rotate(45deg)' } }}>
              <Box component="summary" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 2.2, cursor: 'pointer', listStyle: 'none', fontSize: { xs: 17, md: 19 }, fontWeight: 600, color: ink,
                '&::-webkit-details-marker': { display: 'none' }, '&:hover, &:focus-visible': { color: accent } }}>
                {q}<AddIcon sx={{ transition: 'transform .2s', flexShrink: 0 }} />
              </Box>
              <Typography color="text.secondary" sx={{ pb: 2.6, maxWidth: 720, lineHeight: 1.7 }}>{a}</Typography>
            </Box>
          ))}
        </Container>
      </Box>

      <Box ref={form} component="section" sx={{ py: { xs: 9, md: 14 }, bgcolor: ink, color: '#fff', scrollMarginTop: 64 }}>
        <Container maxWidth="xl" sx={columns}>
          <Box>
            <Typography variant="h2" sx={{ fontSize: { xs: '2.1rem', md: '3.25rem' } }}>Tell us about you.</Typography>
            <Typography sx={{ mt: 2, maxWidth: 420, fontSize: { xs: 17, md: 19 }, lineHeight: 1.65, color: '#C9DAF2' }}>
              Our team will call you to talk it through. Prefer to call us? <Link href={`tel:${company.phone.replace(/\s/g, '')}`} color="inherit" sx={{ whiteSpace: 'nowrap' }}>{company.phone}</Link>
            </Typography>
            <Typography variant="body2" sx={{ mt: 3, maxWidth: 420, lineHeight: 1.7, color: '#C9DAF2' }}>
              Applying isn’t an offer or an agreement. Terms and eligibility, including any registration you need, are confirmed in writing before anyone commits.
            </Typography>
          </Box>
          <Apply town={town} setTown={setTown} />
        </Container>
      </Box>
    </main>
  );
}
