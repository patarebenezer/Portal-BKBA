import { Center, Text } from '@chakra-ui/react';
import {
	ArcElement,
	Chart as ChartJS,
	ChartMeta,
	Legend,
	Tooltip,
} from 'chart.js';
import React from 'react';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

import { useRencanaPengadaanDashboard } from '@/http/pemeriksa/hooks/useRencanaPengadaanDashboard';

interface Chart {
	getDatasetMeta?: (index: number) => ChartMeta;
	ctx: CanvasRenderingContext2D;
}
/**
 * Chart - Total BKBA
 * @date 16/06/2023 - 16:50:35
 *
 * @returns {*}
 */
const ChartTotalBKBA = () => {
	const { data: rencanaPengadaanDashboard } = useRencanaPengadaanDashboard();
	const totalPenerimaBantuan =
		(rencanaPengadaanDashboard?.total_penerima_bantuan_afirmasi ?? 0) +
		(rencanaPengadaanDashboard?.total_penerima_bantuan_kinerja ?? 0);

	const dataTotalBKBA = {
		labels: ['Bantuan Afirmasi', 'Bantuan Kinerja'],
		datasets: [
			{
				cutout: '70%',
				pointStyle: 'circle',
				data: [
					rencanaPengadaanDashboard?.total_penerima_bantuan_afirmasi,
					rencanaPengadaanDashboard?.total_penerima_bantuan_kinerja,
				],

				backgroundColor: ['#ED8936', '#FEBD1E'],
				borderColor: ['#ED8936', '#FEBD1E'],
				borderWidth: 1,
			},
		],
	};

	const textTotalBKBA = {
		id: 'textTotalBKBA',
		beforeDatasetsDraw(chart: Chart) {
			const { ctx } = chart;
			ctx.save();
			ctx.font = 'bold 28px sans-serif';
			ctx.textAlign = 'center';
			const datasetMeta = chart.getDatasetMeta?.(0);
			const data = datasetMeta?.data?.[0];
			if (data) {
				ctx?.fillText(totalPenerimaBantuan.toString(), data.x, data.y);
			}
		},
	};

	return (
		<Center py="14px" px="34px" color="white" flexDir="column" pos="relative">
			<Text
				color="gray.600"
				position="absolute"
				top={3}
				fontWeight={600}
				fontSize="sm"
			>
				Total Penerima BKBA
			</Text>
			<Doughnut
				data={dataTotalBKBA}
				height="200px"
				style={{ marginTop: 28 }}
				options={{
					maintainAspectRatio: false,
					plugins: {
						legend: {
							position: 'bottom',
							labels: {
								usePointStyle: true,
								padding: 24,
							},
						},
					},
				}}
				plugins={[textTotalBKBA]}
			/>
		</Center>
	);
};

export default ChartTotalBKBA;
