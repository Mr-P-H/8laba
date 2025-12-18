import React from 'react';
import { FixedSizeList as List } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Typography
} from '@mui/material';

const VirtualTable = ({ columns, data, height = 400 }) => {
  const Row = ({ index, style }) => {
    const row = data[index];
    return (
      <TableRow style={style}>
        {columns.map((column) => (
          <TableCell key={column.accessor}>
            {column.Cell ? column.Cell({ value: row[column.accessor] }) : row[column.accessor]}
          </TableCell>
        ))}
      </TableRow>
    );
  };

  return (
    <Paper sx={{ height, width: '100%' }}>
      <AutoSizer>
        {({ height: autoHeight, width }) => (
          <Table size="small" sx={{ height: autoHeight, width }}>
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell key={column.accessor}>
                    <Typography fontWeight="bold">{column.Header}</Typography>
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              <List
                height={autoHeight - 48}
                itemCount={data.length}
                itemSize={48}
                width={width}
              >
                {Row}
              </List>
            </TableBody>
          </Table>
        )}
      </AutoSizer>
    </Paper>
  );
};

export default VirtualTable;