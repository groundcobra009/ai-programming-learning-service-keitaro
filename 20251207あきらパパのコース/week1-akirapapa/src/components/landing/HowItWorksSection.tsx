'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Edit from '@mui/icons-material/Edit';
import SmartToy from '@mui/icons-material/SmartToy';
import TrendingUp from '@mui/icons-material/TrendingUp';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { ReactNode } from 'react';

interface StepItemProps {
  step: number;
  icon: ReactNode;
  title: string;
  description: string;
  isLast?: boolean;
}

function StepItem({ step, icon, title, description, isLast }: StepItemProps) {
  return (
    <Box
      sx={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
      }}
    >
      {/* Arrow (hidden on mobile and for last item) */}
      {!isLast && (
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            position: 'absolute',
            right: -20,
            top: 40,
            color: 'primary.main',
            zIndex: 1,
          }}
        >
          <ArrowForward sx={{ fontSize: 32 }} />
        </Box>
      )}

      {/* Step number */}
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          backgroundColor: 'primary.main',
          color: 'primary.contrastText',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: '1.2rem',
          mb: 3,
        }}
      >
        {step}
      </Box>

      {/* Card */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          textAlign: 'center',
          width: '100%',
          border: '1px solid',
          borderColor: 'divider',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: 'primary.main',
            transform: 'translateY(-4px)',
            boxShadow: (theme) =>
              theme.palette.mode === 'light'
                ? '0 10px 30px rgba(0, 0, 0, 0.08)'
                : '0 10px 30px rgba(0, 0, 0, 0.2)',
          },
        }}
      >
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
            backgroundColor: (theme) =>
              theme.palette.mode === 'light'
                ? 'rgba(99, 102, 241, 0.1)'
                : 'rgba(129, 140, 248, 0.2)',
          }}
        >
          {icon}
        </Box>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          {description}
        </Typography>
      </Paper>
    </Box>
  );
}

const steps = [
  {
    icon: <Edit sx={{ fontSize: 32, color: 'primary.main' }} />,
    title: 'コードを入力',
    description: 'レビューしてほしいコードをエディタに貼り付けるだけ',
  },
  {
    icon: <SmartToy sx={{ fontSize: 32, color: 'primary.main' }} />,
    title: 'AIがレビュー',
    description: 'Claude AIがコードを分析し、改善点を詳しく解説',
  },
  {
    icon: <TrendingUp sx={{ fontSize: 32, color: 'primary.main' }} />,
    title: 'スキルアップ',
    description: '提案を元にコードを改善。繰り返すことで確実に成長',
  },
];

export default function HowItWorksSection() {
  return (
    <Box
      sx={{
        py: 12,
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? 'grey.50'
            : 'background.paper',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="overline"
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              letterSpacing: 2,
            }}
          >
            HOW IT WORKS
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1,
              mb: 2,
            }}
          >
            3ステップで始められる
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: 'auto' }}
          >
            面倒な設定は不要。今すぐコードレビューを体験できます。
          </Typography>
        </Box>

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={4}
          alignItems="flex-start"
        >
          {steps.map((step, index) => (
            <StepItem
              key={step.title}
              step={index + 1}
              icon={step.icon}
              title={step.title}
              description={step.description}
              isLast={index === steps.length - 1}
            />
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

