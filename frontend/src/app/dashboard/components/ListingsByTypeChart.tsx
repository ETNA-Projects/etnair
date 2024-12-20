import React from 'react';
import ReactECharts from 'echarts-for-react';
import { ListingsByPropertyType } from '../../../interfaces/dashboard/listingsByPropertyType.interface';

interface Props {
  data?: ListingsByPropertyType;
}

interface EChartsParams {
  dataIndex: number;
}

const ListingsByTypeChart: React.FC<Props> = ({ data }) => {
  if (!data) return null;

  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: '{b}: {c}'
    },
    xAxis: {
      type: 'category',
      data: ['Studio', 'House', 'Apartment']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        type: 'bar',
        data: [
          { value: data['studio'] || 0, name: 'Studio' },
          { value: data['house'] || 0, name: 'House' },
          { value: data['apartment'] || 0, name: 'Apartement' }
        ],
        itemStyle: {
          color: (params: EChartsParams) => {
            const colors = ['#5470C6', '#91CC75', '#FAC858'];
            return colors[params.dataIndex];
          },
          borderRadius: [10, 10, 0, 0],
          borderWidth: 2,
          borderColor: '#fff',
          borderType: 'solid'
        }
      }
    ]
  };

  return <ReactECharts option={option} style={{ height: '400px' }} />;
};

export default ListingsByTypeChart;
