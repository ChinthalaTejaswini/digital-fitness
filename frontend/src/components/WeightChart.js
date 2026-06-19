import React, { useState, useEffect } from 'react';
import { calorieAPI } from '../api/api';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import '../styles/components.css';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const WeightChart = ({ userId }) => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(30);

  useEffect(() => {
    fetchWeightData();
  }, [days]);

  const fetchWeightData = async () => {
    try {
      setLoading(true);
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);

      const response = await calorieAPI.getLogs({
        startDate: startDate.toISOString(),
        endDate: endDate.toISOString()
      });

      const logs = response.data.filter(log => log.weight);
      const labels = logs.map(log => new Date(log.date).toLocaleDateString());
      const weights = logs.map(log => log.weight);

      setChartData({
        labels,
        datasets: [
          {
            label: 'Weight (kg)',
            data: weights,
            borderColor: '#FF6B6B',
            backgroundColor: 'rgba(255, 107, 107, 0.1)',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            pointRadius: 4,
            pointBackgroundColor: '#FF6B6B'
          }
        ]
      });
    } catch (error) {
      console.error('Error fetching weight data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading weight chart...</div>;
  }

  return (
    <div className="weight-chart">
      <h2>Weight Progress</h2>

      <div className="chart-controls">
        <button onClick={() => setDays(7)} className={days === 7 ? 'active' : ''}>
          Last 7 Days
        </button>
        <button onClick={() => setDays(30)} className={days === 30 ? 'active' : ''}>
          Last 30 Days
        </button>
        <button onClick={() => setDays(90)} className={days === 90 ? 'active' : ''}>
          Last 90 Days
        </button>
      </div>

      <div className="chart-container">
        {chartData && chartData.labels.length > 0 ? (
          <Line
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: {
                  display: true,
                  labels: {
                    color: '#333'
                  }
                },
                title: {
                  display: true,
                  text: 'Weight Tracking'
                }
              },
              scales: {
                y: {
                  beginAtZero: false,
                  ticks: {
                    color: '#666'
                  },
                  grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                  }
                },
                x: {
                  ticks: {
                    color: '#666'
                  },
                  grid: {
                    color: 'rgba(0, 0, 0, 0.1)'
                  }
                }
              }
            }}
          />
        ) : (
          <p className="empty-state">No weight data available. Start logging your weight!</p>
        )}
      </div>
    </div>
  );
};

export default WeightChart;
