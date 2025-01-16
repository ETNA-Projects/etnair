import React from 'react';
import ReactECharts from 'echarts-for-react';
import { MonthlyRating } from '../../../interfaces/dashboard/monthlyRating.interface';

interface Props {
  data?: MonthlyRating[];
}

const RatingsOverTimeChart: React.FC<Props> = ({ data }) => {
  if (!data) return null;

  const option = {
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: data.map(item => item.moisAnnee)
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 5,
      interval: 1
    },
    series: [
      {
        data: data.map(item => item.note.toFixed(1)),
        type: 'line',
        smooth: true,
        itemStyle: {
          color: '#3b82f6'
        },
        name: 'Note moyenne',
        nameLocation: 'middle',
        nameGap: 30,
        nameTextStyle: {
          fontSize: 16,
          fontWeight: 'bold'
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '400px' }} />;
};

export default RatingsOverTimeChart;
