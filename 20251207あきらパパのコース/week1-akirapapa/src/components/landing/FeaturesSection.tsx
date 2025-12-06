'use client';

import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Bolt from '@mui/icons-material/Bolt';
import GpsFixed from '@mui/icons-material/GpsFixed';
import AccessTime from '@mui/icons-material/AccessTime';
import { ReactNode } from 'react';

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card
      elevation={0}
      sx={{
        height: '100%',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-8px)',
          boxShadow: (theme) =>
            theme.palette.mode === 'light'
              ? '0 20px 40px rgba(0, 0, 0, 0.1)'
              : '0 20px 40px rgba(0, 0, 0, 0.3)',
          borderColor: 'primary.main',
        },
      }}
    >
      <CardContent sx={{ p: 4, textAlign: 'center' }}>
        <Box
          sx={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
            background: (theme) =>
              theme.palette.mode === 'light'
                ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(236, 72, 153, 0.2) 100%)',
          }}
        >
          {icon}
        </Box>
        <Typography
          variant="h6"
          sx={{
            mb: 2,
            fontWeight: 700,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ lineHeight: 1.8 }}
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}

const features = [
  {
    icon: <Bolt sx={{ fontSize: 36, color: 'primary.main' }} />,
    title: '瞬時にフィードバック',
    description:
      'コードを入力するだけで、数秒でAIが詳細なレビューを提供。待ち時間なしで学習を継続できます。',
  },
  {
    icon: <GpsFixed sx={{ fontSize: 36, color: 'primary.main' }} />,
    title: '具体的な改善提案',
    description:
      '問題点の指摘だけでなく、どう修正すべきかの具体例を提示。実践的なスキルが身につきます。',
  },
  {
    icon: <AccessTime sx={{ fontSize: 36, color: 'primary.main' }} />,
    title: '24時間いつでも利用可能',
    description:
      '深夜でも早朝でも、あなたのペースで学習できます。メンターの予約は不要です。',
  },
];

export default function FeaturesSection() {
  return (
    <Box
      id="features"
      sx={{
        py: 12,
        backgroundColor: 'background.default',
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
            FEATURES
          </Typography>
          <Typography
            variant="h2"
            sx={{
              mt: 1,
              mb: 2,
            }}
          >
            なぜCodeMentor AIが選ばれるのか
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: 'auto' }}
          >
            独学でプログラミングを学ぶあなたに、プロレベルのコードレビューを提供します。
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 4,
          }}
        >
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </Box>
      </Container>
    </Box>
  );
}

