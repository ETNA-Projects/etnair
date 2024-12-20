import React from 'react';
import ReactECharts from 'echarts-for-react';
import { BookingsByStatus } from '../../../interfaces/dashboard/bookingsByStatus.interface';

interface Props {
  data?: BookingsByStatus;
}

const BookingsByStatusChart: React.FC<Props> = ({ data }) => {
  if (!data) return null;
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        type: 'pie',
        radius: '50%',
        data: [
          { value: data.confirmed, name: 'Confirmées' },
          { value: data.pending, name: 'En attente' },
          { value: data.cancelled, name: 'Annulées' }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '400px' }} />;
};

export default BookingsByStatusChart;
