import React from 'react';
import { useSelector } from 'react-redux';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Rating,
  Avatar,
  Chip,
  useMediaQuery
} from '@mui/material';
import {
  Comment as CommentIcon,
  Person as PersonIcon
} from '@mui/icons-material';

const ReadOnlyFeedback = () => {
  const isMobile = useMediaQuery('(max-width:600px)');
  const feedbacks = useSelector(state => state.feedbacks)
    .filter(fb => fb.status === 'active')
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <Box sx={{ p: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <CommentIcon sx={{ mr: 2, fontSize: 30, color: 'primary.main' }} />
        <Typography variant="h5">Отзывы пользователей</Typography>
        <Chip 
          label={`${feedbacks.length} отзывов`} 
          color="primary" 
          variant="outlined" 
          sx={{ ml: 2 }}
        />
      </Box>

      {feedbacks.length === 0 ? (
        <Typography color="text.secondary" align="center" sx={{ py: 4 }}>
          Пока нет отзывов
        </Typography>
      ) : (
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 2 
        }}>
          {feedbacks.map((feedback) => (
            <Card key={feedback.id} variant="outlined">
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar sx={{ width: 40, height: 40, mr: 2, bgcolor: 'primary.light' }}>
                    <PersonIcon />
                  </Avatar>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {feedback.userName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(feedback.date).toLocaleDateString('ru-RU')}
                    </Typography>
                  </Box>
                </Box>
                
                <Box sx={{ mb: 2 }}>
                  <Rating value={feedback.rating} readOnly size="small" />
                  <Typography variant="body2" sx={{ mt: 0.5 }}>
                    Оценка: {feedback.rating}/5
                  </Typography>
                </Box>
                
                <Typography variant="body2" sx={{ 
                  p: 1, 
                  bgcolor: 'grey.50', 
                  borderRadius: 1,
                  minHeight: 60
                }}>
                  {feedback.text}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ReadOnlyFeedback;