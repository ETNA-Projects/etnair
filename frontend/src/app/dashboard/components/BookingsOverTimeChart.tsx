import React from 'react';
import ReactECharts from 'echarts-for-react';

interface BookingData {
  moisAnnee: string;
  nombreDeReservations: number;
}

interface Props {
  data?: BookingData[];
}

const BookingsOverTimeChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

  const months = data.map(item => item.moisAnnee);
  const counts = data.map(item => item.nombreDeReservations);

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line'
      }
    },
    grid: {
      left: '5%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: months,
      axisLabel: {
        rotate: 45
      }
    },
    yAxis: {
      type: 'value',
      name: 'Nombre de réservations',
      nameLocation: 'middle',
      nameGap: 30
    },
    series: [
      {
        name: 'Réservations',
        type: 'line',
        data: counts,
        itemStyle: {
          color: '#3b82f6'
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '400px' }} />;
};

export default BookingsOverTimeChart;
