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
 * Chart -  Safeguard Report Progress
 * @date 16/06/2023 - 16:50:01
 *
 * @returns {*}
 */
const ChartSafeguardReportProgress = () => {
	const { data: rencanaPengadaanDashboard } = useRencanaPengadaanDashboard();

	const numberSelesaiSpj = parseFloat(
		rencanaPengadaanDashboard?.selesai_spj_percentage ?? '0'
	);

	const dataPercentage = {
		labels: ['selesai pelaporan'],
		datasets: [
			{
				cutout: '75%',
				data: [numberSelesaiSpj, 100 - numberSelesaiSpj],
				backgroundColor: ['#00B5D8', '#e0e0e0'],
			},
		],
	};

	const textPercentageSelesaiSpj = {
		id: 'textPercentageSelesaiSpj',

		beforeDatasetsDraw(chart: Chart) {
			const { ctx } = chart;
			ctx.save();
			ctx.font = 'bold 28px sans-serif';
			ctx.textAlign = 'center';
			const datasetMeta = chart.getDatasetMeta?.(0);
			const data = datasetMeta?.data?.[0];
			if (data) {
				ctx?.fillText(
					rencanaPengadaanDashboard?.selesai_spj_percentage ?? '',
					data.x,
					data.y + 10
				);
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
				Progress Pelaporan Safeguard
			</Text>
			<Doughnut
				data={dataPercentage}
				style={{ marginTop: 28, marginBottom: 20 }}
				height="150px"
				plugins={[textPercentageSelesaiSpj]}
				options={{
					aspectRatio: 1,
					maintainAspectRatio: false,
					plugins: {
						tooltip: {
							enabled: false,
						},
						legend: {
							display: false,
							position: 'bottom',
							labels: {
								padding: 24,
							},
						},
					},
				}}
			/>
			<Text color="gray.500" fontSize="xs" position="absolute" bottom={0}>
				{rencanaPengadaanDashboard?.selesai_spj_percentage} telah menyelesaikan
				pelaporan Safeguard
			</Text>
		</Center>
	);
};

export default ChartSafeguardReportProgress;
