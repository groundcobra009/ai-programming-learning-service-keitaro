'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import Link from 'next/link';
import { ArrowBack } from '@mui/icons-material';

export default function SignupPage() {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" sx={{ mb: 2 }}>
          新規登録ページ
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          （今後実装予定）
        </Typography>
        <Button
          component={Link}
          href="/"
          startIcon={<ArrowBack />}
          variant="outlined"
        >
          トップに戻る
        </Button>
      </Box>
    </Container>
  );
}

