import {
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import {
	ColumnDef,
	flexRender,
	getCoreRowModel,
	useReactTable,
} from '@tanstack/react-table';
import * as React from 'react';

export interface TableBkbaProps<T extends object> {
	data: T[];
	columns: ColumnDef<T>[];
}

const TableBkba = <T extends object>({ data, columns }: TableBkbaProps<T>) => {
	const table = useReactTable({
		data,
		getCoreRowModel: getCoreRowModel(),
		columns,
	});
	return (
		<TableContainer mt="2" w="full">
			<Table size="md">
				<Thead>
					{table.getHeaderGroups().map((headerGroup) => (
						<Tr key={headerGroup.id} border="1px solid #E5E7EB">
							{headerGroup.headers.map((header) => (
								<Th
									bg="bkba.600"
									color="white"
									border="1px solid #E5E7EB"
									textAlign="center"
									key={header.id}
									colSpan={header.colSpan}
								>
									{header.isPlaceholder
										? null
										: flexRender(
												header.column.columnDef.header,
												header.getContext()
										  )}
								</Th>
							))}
						</Tr>
					))}
				</Thead>
				<Tbody>
					{table.getRowModel().rows.map((row) => (
						<Tr
							key={row.id}
							_even={{ background: 'gray.100' }}
							border="1px solid"
							borderColor="gray.300"
						>
							{row.getVisibleCells().map((cell) => (
								<Td border="1px solid #E5E7EB" textAlign="center" key={cell.id}>
									{flexRender(cell.column.columnDef.cell, cell.getContext())}
								</Td>
							))}
						</Tr>
					))}
				</Tbody>
			</Table>
		</TableContainer>
	);
};

export default TableBkba;
