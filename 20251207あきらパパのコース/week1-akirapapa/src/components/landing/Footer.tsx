'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiLink from '@mui/material/Link';
import Code from '@mui/icons-material/Code';

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        py: 6,
        borderTop: '1px solid',
        borderColor: 'divider',
        backgroundColor: 'background.paper',
      }}
    >
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={3}
        >
          {/* Logo & Copyright */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Code sx={{ fontSize: 24, color: 'primary.main' }} />
            <Typography
              variant="body1"
              sx={{
                fontWeight: 600,
                background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              CodeMentor AI
            </Typography>
          </Box>

          {/* Links */}
          <Stack
            direction="row"
            spacing={4}
            sx={{
              '& a': {
                color: 'text.secondary',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                '&:hover': {
                  color: 'primary.main',
                },
              },
            }}
          >
            <MuiLink href="#" underline="none">
              プライバシーポリシー
            </MuiLink>
            <MuiLink href="#" underline="none">
              利用規約
            </MuiLink>
            <MuiLink href="#" underline="none">
              お問い合わせ
            </MuiLink>
          </Stack>
        </Stack>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            textAlign: 'center',
            mt: 4,
          }}
        >
          © {new Date().getFullYear()} CodeMentor AI. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

