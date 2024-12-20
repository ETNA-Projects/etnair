import React from 'react';
import { GlobalStatistics } from '../../../interfaces/dashboard/globalStatistics.interface';
import styles from '../dashboard.module.css';
import { LuArrowUp, LuArrowDown } from 'react-icons/lu';

interface Props {
  globalStats?: GlobalStatistics;
}

const GlobalStatsCard: React.FC<Props> = ({ globalStats }) => {
  if (!globalStats) return null;

  const getGrowthStyle = (rate: number) => ({
    color: rate >= 0 ? 'green' : 'red',
    fontSize: '0.8em',
    marginLeft: '5px'
  });

  const getGrowthIcon = (rate: number, type: 'percentage' | 'number') => (
    <span style={{ display: 'inline-flex', alignItems: 'center' , marginLeft: '10px'}}>
      {rate >= 0 ? 
        <LuArrowUp className="text-green-500" style={{ fontSize: '0.8em', marginRight: '3px' }} /> : 
        <LuArrowDown className="text-red-500" style={{ fontSize: '0.8em', marginRight: '3px' }} />
      }
      <span style={getGrowthStyle(rate)}>
        {type === 'percentage' ? rate.toFixed(2) : rate.toFixed(0)}
        {type === 'percentage' ? '%' : ''}
      </span>
    </span>
  );
  

  return (
    <div className={styles.statsGrid}>
      <div className={styles.statCard}>
        <h3>Utilisateurs</h3>
        <p>
          {globalStats.totalUsers}
          <span style={getGrowthStyle(globalStats.userGrowthRate)}>
          {getGrowthIcon(globalStats.userGrowthRate, 'number')} 
          </span>
        </p>
        <div className="icon-bottom-left">
         
        </div>
      </div>            
      <div className={styles.statCard}>
        <h3>Réservations</h3>
        <p>
          {globalStats.totalBookings}
          <span style={getGrowthStyle(globalStats.bookingGrowthRate)}>
          {getGrowthIcon(globalStats.bookingGrowthRate, 'percentage')}
          </span>
        </p>
        
      </div>
      <div className={styles.statCard}>
        <h3>Annonces</h3>
        <p>
          {globalStats.totalListings}
          <span style={getGrowthStyle(globalStats.listingGrowthRate)}>
          {getGrowthIcon(globalStats.listingGrowthRate, 'percentage')}
          </span>
        </p>
      </div>
      <div className={styles.statCard}>
        <h3>Avis</h3>
        <p>
          {globalStats.totalReviews}
          <span style={getGrowthStyle(globalStats.reviewGrowthRate)}>
          {getGrowthIcon(globalStats.reviewGrowthRate, 'percentage')}
          </span>
        </p>
       
      </div>
      <div className={styles.statCard}>
        <h3>Note moyenne</h3>
        <p>{globalStats.averageRating.toFixed(1)}/5</p>
      </div>
    </div>
  );
};

export default GlobalStatsCard;
