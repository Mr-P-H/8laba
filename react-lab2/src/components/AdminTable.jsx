import React, { useMemo, useState, useEffect } from 'react';
import { useTable, useSortBy, useFlexLayout, useBlockLayout } from 'react-table';
import { useDispatch, useSelector } from 'react-redux';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Box,
  Typography,
  TextField,
  Button,
  useMediaQuery
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Block as BlockIcon,
  CheckCircle as ActiveIcon,
  ArrowUpward,
  ArrowDownward,
  DragIndicator
} from '@mui/icons-material';

const AdminTable = ({ data, columns, title, onDelete, onToggleStatus }) => {
  const dispatch = useDispatch();
  const isMobile = useMediaQuery('(max-width:768px)');
  const [tableData, setTableData] = useState(data);
  const [search, setSearch] = useState('');

  // Фильтрация данных
  useEffect(() => {
    if (search) {
      const filtered = data.filter(item =>
        Object.values(item).some(value =>
          String(value).toLowerCase().includes(search.toLowerCase())
        )
      );
      setTableData(filtered);
    } else {
      setTableData(data);
    }
  }, [data, search]);

  // Конфигурация таблицы
  const tableColumns = useMemo(() => columns, [columns]);
  const tableInstance = useTable(
    {
      columns: tableColumns,
      data: tableData,
    },
    useSortBy,
    isMobile ? useBlockLayout : useFlexLayout
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
  } = tableInstance;

  // Обработчики действий
  const handleDelete = (id) => {
    if (window.confirm('Вы уверены?')) {
      dispatch(onDelete(id));
    }
  };

  const handleToggleStatus = (id) => {
    dispatch(onToggleStatus(id));
  };

  // Мобильный вид - фиксированная первая колонка
  const renderMobileTable = () => (
    <Box sx={{ overflowX: 'auto', maxWidth: '100%' }}>
      <Box sx={{ display: 'flex', minWidth: '600px' }}>
        {/* Фиксированная колонка */}
        <Box sx={{ minWidth: 150, borderRight: '1px solid #e0e0e0' }}>
          {rows.map((row, i) => {
            prepareRow(row);
            return (
              <Box key={i} sx={{ p: 1, borderBottom: '1px solid #e0e0e0', height: 60 }}>
                {row.cells[0].render('Cell')}
              </Box>
            );
          })}
        </Box>
        
        {/* Прокручиваемые колонки */}
        <Box sx={{ overflowX: 'auto' }}>
          <Box sx={{ display: 'flex' }}>
            {headerGroups[0].headers.slice(1).map((column, i) => (
              <Box key={i} sx={{ minWidth: 120, p: 1, fontWeight: 'bold', borderBottom: '1px solid #e0e0e0' }}>
                {column.render('Header')}
              </Box>
            ))}
          </Box>
          {rows.map((row, i) => {
            prepareRow(row);
            return (
              <Box key={i} sx={{ display: 'flex', borderBottom: '1px solid #e0e0e0' }}>
                {row.cells.slice(1).map((cell, j) => (
                  <Box key={j} sx={{ minWidth: 120, p: 1, height: 60 }}>
                    {cell.render('Cell')}
                  </Box>
                ))}
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );

  // Десктопный вид
  const renderDesktopTable = () => (
    <TableContainer component={Paper} sx={{ maxHeight: 500 }}>
      <Table {...getTableProps()} stickyHeader size="small">
        <TableHead>
          {headerGroups.map(headerGroup => (
            <TableRow {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map(column => (
                <TableCell
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  sx={{ 
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    backgroundColor: '#f5f5f5'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {column.render('Header')}
                    {column.isSorted ? (
                      column.isSortedDesc ? <ArrowDownward fontSize="small" /> : <ArrowUpward fontSize="small" />
                    ) : null}
                  </Box>
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody {...getTableBodyProps()}>
          {rows.map(row => {
            prepareRow(row);
            return (
              <TableRow {...row.getRowProps()}>
                {row.cells.map(cell => (
                  <TableCell {...cell.getCellProps()}>
                    {cell.render('Cell')}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>
        {title}
      </Typography>
      
      {/* Поиск */}
      <Box sx={{ mb: 2, display: 'flex', gap: 2 }}>
        <TextField
          size="small"
          placeholder="Поиск..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 300 }}
        />
        <Chip 
          label={`Найдено: ${tableData.length}`} 
          color="primary" 
          variant="outlined" 
        />
      </Box>

      {/* Таблица */}
      {isMobile ? renderMobileTable() : renderDesktopTable()}
    </Box>
  );
};

export default AdminTable;