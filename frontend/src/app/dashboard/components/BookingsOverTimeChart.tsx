import React from 'react';
import ReactECharts from 'echarts-for-react';
import { BookingData } from '../../../interfaces/dashboard/bookingData.interface';

interface Props {
  data?: BookingData[];
}

const BookingsOverTimeChart: React.FC<Props> = ({ data }) => {
  if (!data || data.length === 0) return null;

  const months = data.map(item => item.moisAnnee);
  const propertyTypes = ['apartment', 'studio', 'Non spécifié', 'house'];
  
  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'line'
      }
    },
    legend: {
      data: propertyTypes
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
    series: propertyTypes.map(type => ({
      name: type,
      type: 'line',
      data: data.map(item => item.reservationsParType[type] || 0),
      itemStyle: {
        color: type === 'Non spécifié' ? '#FF6B6B' :
              type === 'apartment' ? '#4ECDC4' :
              type === 'studio' ? '#FFD93D' :
              '#A0AEC0'
      }
    }))
  };

  return <ReactECharts option={option} style={{ height: '400px' }} />;
};

export default BookingsOverTimeChart;
