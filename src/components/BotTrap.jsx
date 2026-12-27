import { Box } from '@mui/material';

// Hidden from people; the server silently ignores a form that has it filled in.
export default function BotTrap({ value, onChange }) {
  return (
    <Box component="input" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={value} onChange={onChange}
      sx={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />
  );
}
