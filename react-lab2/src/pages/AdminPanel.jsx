import React, { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  Box, 
  Typography, 
  Tabs, 
  Tab, 
  Paper,
  Chip,
  IconButton,
  Tooltip,
  Switch
} from '@mui/material';
import {
  People as PeopleIcon,
  Feedback as FeedbackIcon,
  AdminPanelSettings as AdminIcon,
  Delete as DeleteIcon,
  Block as BlockIcon,
  CheckCircle as ActiveIcon
} from '@mui/icons-material';
import AdminTable from '../components/AdminTable';

const AdminPanel = () => {
  const dispatch = useDispatch();
  const { users, feedbacks } = useSelector(state => ({
    users: state.users,
    feedbacks: state.feedbacks
  }));
  const [tabValue, setTabValue] = React.useState(0);

  // Колонки для таблицы пользователей
  const userColumns = useMemo(() => [
    {
      Header: 'ID',
      accessor: 'id',
      width: 50
    },
    {
      Header: 'Имя',
      accessor: 'name',
      width: 150
    },
    {
      Header: 'Email',
      accessor: 'email',
      width: 200
    },
    {
      Header: 'Роль',
      accessor: 'role',
      width: 100,
      Cell: ({ value }) => (
        <Chip 
          label={value === 'admin' ? 'Админ' : 'Пользователь'} 
          color={value === 'admin' ? 'secondary' : 'default'}
          size="small"
        />
      )
    },
    {
      Header: 'Статус',
      accessor: 'status',
      width: 120,
      Cell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Chip 
            label={row.original.status === 'active' ? 'Активен' : 'Заблокирован'} 
            color={row.original.status === 'active' ? 'success' : 'error'}
            size="small"
          />
          <Tooltip title={row.original.status === 'active' ? 'Заблокировать' : 'Активировать'}>
            <Switch
              size="small"
              checked={row.original.status === 'active'}
              onChange={() => handleToggleUserStatus(row.original.id)}
            />
          </Tooltip>
        </Box>
      )
    },
    {
      Header: 'Дата регистрации',
      accessor: 'createdAt',
      width: 150
    },
    {
      Header: 'Действия',
      width: 120,
      Cell: ({ row }) => (
        <Box>
          <Tooltip title="Удалить">
            <IconButton 
              size="small" 
              color="error"
              onClick={() => handleDeleteUser(row.original.id)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={row.original.status === 'active' ? 'Заблокировать' : 'Разблокировать'}>
            <IconButton 
              size="small" 
              color={row.original.status === 'active' ? 'warning' : 'success'}
              onClick={() => handleToggleUserStatus(row.original.id)}
            >
              {row.original.status === 'active' ? <BlockIcon fontSize="small" /> : <ActiveIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ], []);

  // Колонки для таблицы отзывов
  const feedbackColumns = useMemo(() => [
    {
      Header: 'ID',
      accessor: 'id',
      width: 50
    },
    {
      Header: 'Пользователь',
      accessor: 'userName',
      width: 150
    },
    {
      Header: 'Текст',
      accessor: 'text',
      width: 300,
      Cell: ({ value }) => (
        <Typography variant="body2" sx={{ 
          maxWidth: 250,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap'
        }}>
          {value}
        </Typography>
      )
    },
    {
      Header: 'Оценка',
      accessor: 'rating',
      width: 100,
      Cell: ({ value }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {'★'.repeat(value)}
          {'☆'.repeat(5 - value)}
          <Typography variant="body2" sx={{ ml: 1 }}>({value})</Typography>
        </Box>
      )
    },
    {
      Header: 'Статус',
      accessor: 'status',
      width: 120,
      Cell: ({ row }) => (
        <Chip 
          label={row.original.status === 'active' ? 'Активен' : 'Скрыт'} 
          color={row.original.status === 'active' ? 'success' : 'default'}
          size="small"
        />
      )
    },
    {
      Header: 'Дата',
      accessor: 'date',
      width: 120
    },
    {
      Header: 'Действия',
      width: 120,
      Cell: ({ row }) => (
        <Box>
          <Tooltip title="Удалить">
            <IconButton 
              size="small" 
              color="error"
              onClick={() => handleDeleteFeedback(row.original.id)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title={row.original.status === 'active' ? 'Скрыть' : 'Показать'}>
            <IconButton 
              size="small" 
              color={row.original.status === 'active' ? 'warning' : 'success'}
              onClick={() => handleToggleFeedbackStatus(row.original.id)}
            >
              {row.original.status === 'active' ? <BlockIcon fontSize="small" /> : <ActiveIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>
      )
    }
  ], []);

  // Обработчики для пользователей
  const handleDeleteUser = (id) => {
    dispatch({ type: 'DELETE_USER', payload: id });
  };

  const handleToggleUserStatus = (id) => {
    dispatch({ type: 'TOGGLE_USER_STATUS', payload: id });
  };

  // Обработчики для отзывов
  const handleDeleteFeedback = (id) => {
    dispatch({ type: 'DELETE_FEEDBACK', payload: id });
  };

  const handleToggleFeedbackStatus = (id) => {
    dispatch({ type: 'TOGGLE_FEEDBACK_STATUS', payload: id });
  };

  return (
    <Box sx={{ p: { xs: 1, md: 3 } }}>
      <Paper sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <AdminIcon sx={{ mr: 2, fontSize: 40, color: 'primary.main' }} />
          <Box>
            <Typography variant="h4">Панель администратора</Typography>
            <Typography variant="body2" color="text.secondary">
              Управление пользователями и отзывами
            </Typography>
          </Box>
        </Box>

        <Tabs 
          value={tabValue} 
          onChange={(e, newValue) => setTabValue(newValue)}
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab 
            icon={<PeopleIcon />} 
            iconPosition="start" 
            label={`Пользователи (${users.length})`} 
          />
          <Tab 
            icon={<FeedbackIcon />} 
            iconPosition="start" 
            label={`Отзывы (${feedbacks.length})`} 
          />
        </Tabs>
      </Paper>

      {tabValue === 0 && (
        <AdminTable
          data={users}
          columns={userColumns}
          title="Управление пользователями"
          onDelete={() => ({ type: 'DELETE_USER' })}
          onToggleStatus={() => ({ type: 'TOGGLE_USER_STATUS' })}
        />
      )}

      {tabValue === 1 && (
        <AdminTable
          data={feedbacks}
          columns={feedbackColumns}
          title="Управление отзывами"
          onDelete={() => ({ type: 'DELETE_FEEDBACK' })}
          onToggleStatus={() => ({ type: 'TOGGLE_FEEDBACK_STATUS' })}
        />
      )}
    </Box>
  );
};

export default AdminPanel;