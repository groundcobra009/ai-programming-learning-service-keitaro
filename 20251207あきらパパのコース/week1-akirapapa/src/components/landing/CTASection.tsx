'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Link from 'next/link';

export default function CTASection() {
  return (
    <Box
      sx={{
        py: 12,
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: (theme) =>
            theme.palette.mode === 'light'
              ? 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)'
              : 'linear-gradient(135deg, #4F46E5 0%, #DB2777 100%)',
          zIndex: 0,
        },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '200%',
          height: '200%',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
          zIndex: 0,
        },
      }}
    >
      {/* Decorative elements */}
      <Box
        sx={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -50,
          left: -50,
          width: 200,
          height: 200,
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          zIndex: 0,
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography
            variant="h2"
            sx={{
              color: '#FFFFFF',
              mb: 2,
            }}
          >
            今すぐ、コードレビューを体験しよう
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              mb: 5,
              fontWeight: 400,
            }}
          >
            無料プランで今すぐ始められます。クレジットカード不要。
          </Typography>
          <Button
            component={Link}
            href="/signup"
            variant="contained"
            size="large"
            endIcon={<ArrowForward />}
            sx={{
              px: 5,
              py: 2,
              fontSize: '1.2rem',
              backgroundColor: '#FFFFFF',
              color: '#6366F1',
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                transform: 'translateY(-2px)',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            無料で始める
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

