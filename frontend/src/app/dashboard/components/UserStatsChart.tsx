import React from 'react';
import ReactECharts from 'echarts-for-react';
import { UserStatistics } from '../../../interfaces/dashboard/userStatistics.interface';

interface Props {
  data?: UserStatistics;
}

const UserStatsChart: React.FC<Props> = ({ data }) => {
  if (!data) return null;
  
  const bookingsDistribution = Object.values(data.bookingsDistribution);
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    xAxis: {
      type: 'category',
      data: ['0', '1-2', '3-5', '6-10', '10+'],
      name: 'Nombre de réservations'
    },
    yAxis: {
      type: 'value',
      name: 'Nombre d\'utilisateurs'
    },
    series: [
      {
        data: [
          bookingsDistribution.filter(n => n === 0).length,
          bookingsDistribution.filter(n => n >= 1 && n <= 2).length,
          bookingsDistribution.filter(n => n >= 3 && n <= 5).length,
          bookingsDistribution.filter(n => n >= 6 && n <= 10).length,
          bookingsDistribution.filter(n => n > 10).length
        ],
        type: 'bar'
      }
    ]
  };

  return (
    <div>
      <div style={{ marginBottom: '20px' }}>
        <p>Nombre total d&apos;utilisateurs: {data?.totalUsers}</p>
        <p>Moyenne de réservations par utilisateur: {data?.averageBookingsPerUser.toFixed(2)}</p>
      </div>
      <ReactECharts option={option} style={{ height: '400px' }} />
    </div>
  );
};

export default UserStatsChart;
