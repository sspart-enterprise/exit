import { useEffect, useState } from 'react';
import { Box, Button, Container, Link, Skeleton, Typography } from '@mui/material';
import CheckIcon from '@mui/icons-material/CheckCircleRounded';
import AddIcon from '@mui/icons-material/Add';
import { getPlans } from '../api';
import { mainAction, tradeOpen, tradeUrl } from '../config';
import SectionHeading from '../components/SectionHeading';
import { accent, ink, mist } from '../theme';

const inr = (n) => `₹${Number(n).toLocaleString('en-IN')}`;
const faq = [
  ['What is a funded account?', 'You pay a one-time plan fee and trade Exit’s capital. Grow the account and you keep your share of the profit.'],
  ['Can I lose more than the fee?', 'No. Trading losses come out of Exit’s capital. The plan fee is all you pay.'],
  ['Can I withdraw the capital?', 'No. The capital is Exit’s and is only for trading. The profit you make with it is shared, and your part is paid to your bank.'],
  ['What can I trade?', 'Stocks, futures and options on NSE and BSE, and commodities on MCX. You don’t need a broker account or a deposit.'],
  ['When does it start?', 'Soon. Leave your email and we’ll write to you the day it does.'],
];

// Account rules, not benefits: the Terms and the checkout carry them.
const RULE = /^(Trade \d+ working days|Losses cut at )/;

function Plan({ p }) {
  return (
    <Box component="li" sx={{ display: 'flex', flexDirection: 'column', p: { xs: 3, md: 4 }, borderRadius: 6, bgcolor: '#fff', border: '1px solid', borderColor: p.recommended ? accent : 'rgba(18,40,74,.12)' }}>
      <Typography component="h3" sx={{ fontWeight: 600, color: 'text.secondary' }}>Trade with</Typography>
      <Typography sx={{ fontSize: { xs: 36, md: 46 }, fontWeight: 700, letterSpacing: '-0.04em', lineHeight: 1.1, color: ink }}>{inr(p.funded.capital)}</Typography>
      <Typography sx={{ mt: 1, color: 'text.secondary' }}><Box component="b" sx={{ color: ink, fontSize: 20 }}>{inr(p.price)}</Box> one-time fee</Typography>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 3, mb: 4, display: 'grid', gap: 1.4 }}>
        {/* the first line repeats the capital above */}
        {p.features.split(',').slice(1).filter((f) => !RULE.test(f)).map((f) => (
          <Box component="li" key={f} sx={{ display: 'flex', gap: 1.2, fontSize: 15.5, lineHeight: 1.5 }}>
            <CheckIcon sx={{ fontSize: 20, color: accent, mt: '2px', flexShrink: 0 }} />{f}
          </Box>
        ))}
      </Box>
      <Button size="large" variant={p.recommended ? 'contained' : 'outlined'} href={mainAction.href} sx={{ mt: 'auto' }}>
        {mainAction.label}
      </Button>
    </Box>
  );
}

// The funded account in full: what each plan costs and gives, then the usual questions. The figures are Exit Trade's own live plans.
export default function FundedDetails() {
  const [plans, setPlans] = useState(null); // null while loading, false when they can't be read
  useEffect(() => { getPlans().then((p) => setPlans(p.length ? p : false), () => setPlans(false)); }, []);
  return (
    <Box id="plans" component="section" sx={{ py: { xs: 9, md: 14 }, bgcolor: mist, scrollMarginTop: 64 }}>
      <Container maxWidth="xl">
        <SectionHeading title="Pick your capital. Pay once." subtitle="Every plan has the same rules. Only the capital changes." />
        {plans === false ? (
          <Typography sx={{ fontSize: 17 }}>We can’t show the plans right now. <Link href="#contact">Ask us</Link> and we’ll take you through them.</Typography>
        ) : (
          <Box component="ul" aria-busy={!plans} sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 3, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '1fr 1fr' } }}>
            {plans ? plans.map((p) => <Plan key={p.id} p={p} />)
              : [0, 1].map((i) => <Skeleton key={i} component="li" variant="rounded" height={450} sx={{ borderRadius: 6 }} />)}
          </Box>
        )}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2.5 }}>
          Trading involves risk. Plans may change before launch. The account rules are in the <Link href={`${tradeUrl}/legal`}>Terms and conditions</Link>.
        </Typography>

        <Typography variant="h3" sx={{ mt: { xs: 7, md: 10 }, mb: 2, fontSize: { xs: 26, md: 32 } }}>Questions people ask</Typography>
        {faq.filter(([q]) => !tradeOpen || q !== 'When does it start?').map(([q, a]) => (
          <Box component="details" key={q} name="funded-faq" sx={{ borderTop: '1px solid rgba(18,40,74,.14)', '&[open] summary svg': { transform: 'rotate(45deg)' } }}>
            <Box component="summary" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 2.2, cursor: 'pointer', listStyle: 'none', fontSize: { xs: 17, md: 19 }, fontWeight: 600, color: ink,
              '&::-webkit-details-marker': { display: 'none' }, '&:hover, &:focus-visible': { color: accent } }}>
              {q}<AddIcon sx={{ transition: 'transform .2s', flexShrink: 0 }} />
            </Box>
            <Typography color="text.secondary" sx={{ pb: 2.6, maxWidth: 720, lineHeight: 1.7 }}>{a}</Typography>
          </Box>
        ))}
      </Container>
    </Box>
  );
}
