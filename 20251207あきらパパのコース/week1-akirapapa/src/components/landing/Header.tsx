'use client';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import DarkMode from '@mui/icons-material/DarkMode';
import LightMode from '@mui/icons-material/LightMode';
import Code from '@mui/icons-material/Code';
import { useColorMode } from '@/app/providers';
import Link from 'next/link';

export default function Header() {
  const { mode, toggleColorMode } = useColorMode();
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 50,
  });

  return (
    <AppBar
      position="sticky"
      elevation={trigger ? 2 : 0}
      sx={{
        backgroundColor: trigger
          ? 'background.paper'
          : 'transparent',
        transition: 'all 0.3s ease',
        backdropFilter: trigger ? 'blur(10px)' : 'none',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Code
              sx={{
                fontSize: 32,
                color: 'primary.main',
              }}
            />
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              CodeMentor AI
            </Typography>
          </Box>

          {/* Navigation */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <IconButton
              onClick={toggleColorMode}
              color="inherit"
              sx={{ color: 'text.primary' }}
              aria-label="テーマ切り替え"
            >
              {mode === 'dark' ? <LightMode /> : <DarkMode />}
            </IconButton>
            <Button
              component={Link}
              href="/login"
              sx={{
                color: 'text.primary',
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              ログイン
            </Button>
            <Button
              component={Link}
              href="/signup"
              variant="contained"
              color="primary"
            >
              新規登録
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

