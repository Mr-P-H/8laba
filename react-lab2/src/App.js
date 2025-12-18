import React, { useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Button,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  useMediaQuery,
  Fab
} from '@mui/material';
import {
  Menu as MenuIcon,
  Brightness4,
  Brightness7,
  Home,
  Person,
  Assignment,
  Feedback,
  ExitToApp,
  Dashboard,
  Edit,
  Chat,
  Info,
  Science,
  Close,
  AdminPanelSettings  // ← НОВАЯ ИКОНКА
} from '@mui/icons-material';
import AdminPanel from './pages/AdminPanel';  // ← НОВЫЙ ИМПОРТ
import ReadOnlyFeedback from './components/ReadOnlyFeedback';  // ← НОВЫЙ ИМПОРТ

// Страницы
const HomePage = () => (
  <Box sx={{ p: { xs: 2, md: 3 } }}>
    <Typography variant="h4" gutterBottom>
      🏠 Главная страница
    </Typography>
    <Typography variant="body1" paragraph>
      Добро пожаловать в систему лабораторных работ по предмету "Современные средства Web-приложений".
    </Typography>
    <Box sx={{ 
      display: 'grid', 
      gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, 
      gap: 2, 
      mt: 3 
    }}>
      <Box sx={{ p: 2, bgcolor: 'primary.light', borderRadius: 2, color: 'white' }}>
        <Typography variant="h6">Лабораторные работы</Typography>
        <Typography>8 выполненных лабораторных работ</Typography>
      </Box>
      <Box sx={{ p: 2, bgcolor: 'secondary.light', borderRadius: 2, color: 'white' }}>
        <Typography variant="h6">Технологии</Typography>
        <Typography>React, Redux, MUI, REST API, React Table</Typography>
      </Box>
    </Box>
  </Box>
);

const AboutPage = () => {
  const user = useSelector(state => state.auth.user);
  
  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Typography variant="h4" gutterBottom>
        👤 О себе
      </Typography>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' }, 
        gap: 3, 
        alignItems: 'flex-start',
        mt: 2
      }}>
        <Avatar sx={{ width: 100, height: 100, fontSize: 40 }}>
          {user?.name?.charAt(0) || 'U'}
        </Avatar>
        <Box>
          <Typography variant="h5">{user?.name || 'Студент'}</Typography>
          <Typography color="text.secondary">
            Роль: {user?.role === 'admin' ? '👑 Администратор' : '👤 Пользователь'}
          </Typography>
          <Typography paragraph sx={{ mt: 2 }}>
            Студент, изучающий современные технологии веб-разработки.
            В рамках данного проекта выполнены все лабораторные работы от базовых компонентов
            до полноценного SPA приложения с REST API и адаптивным дизайном.
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Email: {user?.email || 'Не указан'}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

const LabPage = ({ labNumber }) => (
  <Box sx={{ p: { xs: 2, md: 3 } }}>
    <Typography variant="h4" gutterBottom>
      🧪 Лабораторная работа #{labNumber}
    </Typography>
    <Box sx={{ 
      p: 3, 
      bgcolor: 'background.paper', 
      borderRadius: 2, 
      boxShadow: 1,
      mt: 2
    }}>
      <Typography variant="h6" gutterBottom>
        Требования к работе #{labNumber}
      </Typography>
      <List>
        <ListItem>• Создание React-компонентов</ListItem>
        <ListItem>• Работа с состоянием (useState, useEffect)</ListItem>
        <ListItem>• Использование Context API</ListItem>
        <ListItem>• Интеграция с REST API</ListItem>
        <ListItem>• Управление состоянием через Redux</ListItem>
        <ListItem>• Адаптивный дизайн с MUI</ListItem>
        <ListItem>• React Table и админ-панель</ListItem>
      </List>
    </Box>
  </Box>
);

const App = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector(state => state.auth);
  
  const [darkMode, setDarkMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  
  const isMobile = useMediaQuery('(max-width:900px)');
  
  // Тема
  const theme = createTheme({
    palette: {
      mode: darkMode ? 'dark' : 'light',
      primary: {
        main: '#1976d2',
      },
      secondary: {
        main: '#dc004e',
      },
    },
  });
  
  // Лабораторные работы (ДОБАВЛЕНА НОВАЯ ВКЛАДКА)
  const labs = [
    { id: 1, name: 'Лаба 1: Введение', path: '/lab/1', icon: <Science /> },
    { id: 2, name: 'Лаба 2: React компоненты', path: '/lab/2', icon: <Assignment /> },
    { id: 3, name: 'Лаба 3: Структура приложения', path: '/lab/3', icon: <Assignment /> },
    { id: 4, name: 'Лаба 4: REST API + Redux', path: '/lab/4', icon: <Assignment /> },
    { id: 5, name: 'Лаба 5: Формы + Аутентификация', path: '/lab/5', icon: <Assignment /> },
    { id: 6, name: 'Лаба 6: Оптимизация', path: '/lab/6', icon: <Assignment /> },
    { id: 7, name: 'Лаба 7: MUI + Адаптивность', path: '/lab/7', icon: <Assignment /> },
    { id: 8, name: 'Админ-панель', path: '/admin', icon: <AdminPanelSettings /> },  // ← НОВАЯ ВКЛАДКА
  ];
  
  // Быстрые действия
  const quickActions = [
    { icon: <Feedback />, label: 'Обратная связь', action: () => alert('Открыть форму обратной связи') },
    { icon: <Edit />, label: 'Редактировать', action: () => navigate('/about') },
    { icon: <Chat />, label: 'Чат поддержки', action: () => alert('Открыть чат') },
    { icon: <Dashboard />, label: 'Панель', action: () => alert('Открыть панель') },
  ];
  
  const handleProfileMenuOpen = (event) => {
    setProfileMenuAnchor(event.currentTarget);
  };
  
  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };
  
  const handleLogout = () => {
    dispatch({ type: 'LOGOUT_USER' });
    navigate('/');
    handleProfileMenuClose();
  };
  
  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };
  
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };
  
  // Переключение роли для теста (только для разработки)
  const switchRole = () => {
    dispatch({ type: 'SWITCH_ROLE' });
  };
  
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center', 
          minHeight: '100vh',
          p: 2
        }}>
          <Box sx={{ 
            maxWidth: 400, 
            width: '100%', 
            textAlign: 'center' 
          }}>
            <Typography variant="h5" gutterBottom>
              🔐 Требуется авторизация
            </Typography>
            <Button 
              variant="contained" 
              onClick={() => dispatch({ type: 'LOGIN_USER' })}
              fullWidth
              sx={{ mt: 2 }}
            >
              Войти как студент
            </Button>
          </Box>
        </Box>
      </ThemeProvider>
    );
  }
  
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        {/* Header */}
        <AppBar position="static">
          <Toolbar>
            {/* Кнопка меню (только на мобильных) */}
            {isMobile && (
              <IconButton
                size="large"
                edge="start"
                color="inherit"
                onClick={toggleDrawer}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
            )}
            
            <Typography 
              variant="h6" 
              component="div" 
              sx={{ 
                flexGrow: 1,
                fontSize: { xs: '1rem', sm: '1.25rem' }
              }}
            >
              Web-приложения
            </Typography>
            
            {/* Навигация в хедере (только на десктопе) */}
            {!isMobile && (
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button 
                  color="inherit" 
                  startIcon={<Home />}
                  onClick={() => navigate('/')}
                >
                  Главная
                </Button>
                <Button 
                  color="inherit" 
                  startIcon={<Person />}
                  onClick={() => navigate('/about')}
                >
                  О себе
                </Button>
                {/* Кнопка админ-панели показывается только админам */}
                {user?.role === 'admin' && (
                  <Button 
                    color="inherit" 
                    startIcon={<AdminPanelSettings />}
                    onClick={() => navigate('/admin')}
                  >
                    Админ-панель
                  </Button>
                )}
              </Box>
            )}
            
            {/* Кнопка переключения роли для теста */}
            <IconButton 
              color="inherit" 
              onClick={switchRole}
              sx={{ mr: 1 }}
              title="Переключить роль (только для теста)"
            >
              <AdminPanelSettings />
            </IconButton>
            
            {/* Переключение темы */}
            <IconButton color="inherit" onClick={toggleTheme} sx={{ ml: 1 }}>
              {darkMode ? <Brightness7 /> : <Brightness4 />}
            </IconButton>
            
            {/* Профиль пользователя */}
            <IconButton onClick={handleProfileMenuOpen} color="inherit">
              <Avatar 
                sx={{ 
                  width: { xs: 32, md: 40 }, 
                  height: { xs: 32, md: 40 },
                  bgcolor: user?.role === 'admin' ? 'secondary.main' : 'primary.main'
                }}
              >
                {user?.name?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>
            
            <Menu
              anchorEl={profileMenuAnchor}
              open={Boolean(profileMenuAnchor)}
              onClose={handleProfileMenuClose}
              transformOrigin={{ horizontal: 'right', vertical: 'top' }}
              anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            >
              <MenuItem disabled>
                <Box>
                  <Typography variant="subtitle2">{user?.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {user?.role === 'admin' ? '👑 Администратор' : '👤 Пользователь'}
                  </Typography>
                </Box>
              </MenuItem>
              <Divider />
              <MenuItem onClick={() => {
                navigate('/about');
                handleProfileMenuClose();
              }}>
                <ListItemIcon>
                  <Person fontSize="small" />
                </ListItemIcon>
                Профиль
              </MenuItem>
              {/* Пункт админ-панели в меню */}
              {user?.role === 'admin' && (
                <MenuItem onClick={() => {
                  navigate('/admin');
                  handleProfileMenuClose();
                }}>
                  <ListItemIcon>
                    <AdminPanelSettings fontSize="small" />
                  </ListItemIcon>
                  Админ-панель
                </MenuItem>
              )}
              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <ExitToApp fontSize="small" />
                </ListItemIcon>
                Выйти
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>
        
        <Box sx={{ display: 'flex', flexGrow: 1 }}>
          {/* Drawer меню (лабораторные работы) */}
          {!isMobile && (
            <Drawer
              variant="permanent"
              sx={{
                width: 240,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                  width: 240,
                  boxSizing: 'border-box',
                  mt: '64px', // Высота AppBar
                },
              }}
            >
              <Box sx={{ overflow: 'auto', p: 2 }}>
                <Typography variant="h6" gutterBottom>
                  📚 Лабораторные
                </Typography>
                <List>
                  {labs.map((lab) => (
                    <ListItem 
                      button 
                      key={lab.id}
                      onClick={() => navigate(lab.path)}
                      selected={window.location.pathname === lab.path}
                    >
                      <ListItemIcon>{lab.icon}</ListItemIcon>
                      <ListItemText 
                        primary={lab.name}
                        primaryTypographyProps={{
                          fontSize: '0.9rem'
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Drawer>
          )}
          
          {/* Мобильное меню */}
          <Drawer
            anchor="left"
            open={drawerOpen && isMobile}
            onClose={toggleDrawer}
            sx={{
              '& .MuiDrawer-paper': {
                width: 280,
                boxSizing: 'border-box',
              },
            }}
          >
            <Box sx={{ p: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">Меню</Typography>
                <IconButton onClick={toggleDrawer}>
                  <Close />
                </IconButton>
              </Box>
              <List>
                <ListItem button onClick={() => { navigate('/'); toggleDrawer(); }}>
                  <ListItemIcon><Home /></ListItemIcon>
                  <ListItemText primary="Главная" />
                </ListItem>
                <ListItem button onClick={() => { navigate('/about'); toggleDrawer(); }}>
                  <ListItemIcon><Person /></ListItemIcon>
                  <ListItemText primary="О себе" />
                </ListItem>
                {/* Админ-панель в мобильном меню */}
                {user?.role === 'admin' && (
                  <ListItem button onClick={() => { navigate('/admin'); toggleDrawer(); }}>
                    <ListItemIcon><AdminPanelSettings /></ListItemIcon>
                    <ListItemText primary="Админ-панель" />
                  </ListItem>
                )}
                <Divider sx={{ my: 2 }} />
                <Typography variant="subtitle2" sx={{ pl: 2, color: 'text.secondary' }}>
                  Лабораторные работы:
                </Typography>
                {labs.map((lab) => (
                  <ListItem 
                    button 
                    key={lab.id}
                    onClick={() => { navigate(lab.path); toggleDrawer(); }}
                  >
                    <ListItemIcon>{lab.icon}</ListItemIcon>
                    <ListItemText primary={lab.name} />
                  </ListItem>
                ))}
              </List>
            </Box>
          </Drawer>
          
          {/* Основной контент */}
          <Box 
            component="main" 
            sx={{ 
              flexGrow: 1,
              p: { xs: 2, sm: 3 },
              width: { xs: '100%', md: `calc(100% - 240px)` }
            }}
          >
            <Container maxWidth="lg" sx={{ height: '100%' }}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/lab/:id" element={<LabPage labNumber={1} />} />
                <Route path="/admin" element={<AdminPanel />} /> {/* ← НОВЫЙ РОУТ */}
              </Routes>
              
              {/* Отзывы только для чтения показываются всем кроме админа */}
              {user?.role !== 'admin' && (
                <Box sx={{ mt: 4 }}>
                  <ReadOnlyFeedback />
                </Box>
              )}
            </Container>
          </Box>
        </Box>
        
        {/* Быстрые действия (Floating Action Button) */}
        <Fab
          color="primary"
          aria-label="quick actions"
          onClick={() => setQuickActionsOpen(!quickActionsOpen)}
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: { xs: 'flex', md: 'none' }
          }}
        >
          <MenuIcon />
        </Fab>
        
        {/* Быстрые действия меню для мобильных */}
        {quickActionsOpen && isMobile && (
          <Box sx={{
            position: 'fixed',
            bottom: 80,
            right: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            zIndex: 1000
          }}>
            {quickActions.map((action, index) => (
              <Fab
                key={index}
                color="secondary"
                size="small"
                aria-label={action.label}
                onClick={action.action}
              >
                {action.icon}
              </Fab>
            ))}
          </Box>
        )}
        
        {/* Быстрые действия для десктопа */}
        {!isMobile && (
          <Box sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
            zIndex: 1000
          }}>
            {quickActions.map((action, index) => (
              <Fab
                key={index}
                color="primary"
                size="small"
                aria-label={action.label}
                onClick={action.action}
                sx={{ mb: 1 }}
              >
                {action.icon}
              </Fab>
            ))}
          </Box>
        )}
        
        {/* Footer */}
        <Box
          component="footer"
          sx={{
            py: 2,
            px: 2,
            mt: 'auto',
            bgcolor: 'primary.dark',
            color: 'white',
          }}
        >
          <Container maxWidth="lg">
            <Typography variant="body2" align="center">
              © Лабораторная работа 8: React Table, Админ-панель, Роли пользователей
            </Typography>
            <Typography variant="body2" align="center" sx={{ mt: 1 }}>
              Текущая роль: {user?.role === 'admin' ? 'Администратор' : 'Пользователь'}
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default App;