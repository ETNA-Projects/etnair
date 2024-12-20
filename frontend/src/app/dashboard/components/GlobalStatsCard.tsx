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
          {globalStats.nombreTotalUtilisateurs}
          <span style={getGrowthStyle(globalStats.tauxCroissanceUtilisateurs)}>
          {getGrowthIcon(globalStats.tauxCroissanceUtilisateurs, 'number')} 
          </span>
        </p>
        <div className="icon-bottom-left">
         
        </div>
      </div>            
      <div className={styles.statCard}>
        <h3>Réservations</h3>
        <p>
          {globalStats.nombreTotalReservations}
          <span style={getGrowthStyle(globalStats.tauxCroissanceReservations)}>
          {getGrowthIcon(globalStats.tauxCroissanceReservations, 'percentage')}
          </span>
        </p>
        
      </div>
      <div className={styles.statCard}>
        <h3>Annonces</h3>
        <p>
          {globalStats.nombreTotalLogements}
          <span style={getGrowthStyle(globalStats.tauxCroissanceLogements)}>
          {getGrowthIcon(globalStats.tauxCroissanceLogements, 'number')}
          </span>
        </p>
      </div>
      <div className={styles.statCard}>
        <h3>Avis</h3>
        <p>
          {globalStats.nombreTotalAvis}
          <span style={getGrowthStyle(globalStats.tauxCroissanceAvis)}>
            {getGrowthIcon(globalStats.tauxCroissanceAvis, 'number')}
          </span>
        </p>
       
      </div>
      <div className={styles.statCard}>
        <h3>Note moyenne</h3>
        <p>{globalStats.noteMoyenne.toFixed(1)}/5</p>
      </div>
    </div>
  );
};

export default GlobalStatsCard;
