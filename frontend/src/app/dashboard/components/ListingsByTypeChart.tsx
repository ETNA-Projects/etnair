import React from 'react';
import ReactECharts from 'echarts-for-react';
import { ListingsByPropertyType } from '../../../interfaces/dashboard/listingsByPropertyType.interface';

interface Props {
  data?: ListingsByPropertyType;
}

const ListingsByTypeChart: React.FC<Props> = ({ data }) => {
  if (!data) return null;

  // Obtenir les 6 derniers mois de données
  const dates = Object.keys(data).sort().slice(-6);

  // Types de propriété spécifiques à afficher
  const propertyTypes = ['apartment', 'studio', 'house'];

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'line' }
    },
    legend: {
      data: propertyTypes
    },
    xAxis: {
      type: 'category',
      data: dates
    },
    yAxis: {
      type: 'value'
    },
    series: propertyTypes.map(type => ({
      name: type,
      type: 'line',
      smooth: false,
      lineStyle: {
        width: 2,
        type: 'solid'
      },
      symbol: 'circle',
      symbolSize: 8,
      data: dates.map(date => data[date][type] || 0)
    }))
  };

  return <ReactECharts option={option} style={{ height: '400px' }} />;
};

export default ListingsByTypeChart;
