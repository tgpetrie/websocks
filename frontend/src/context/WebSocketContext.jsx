import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';

const WebSocketContext = createContext();

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used within a WebSocketProvider');
  }
  return context;
};

export const WebSocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  
  // Data state for all components
  const [bannerTopData, setBannerTopData] = useState(null);
  const [bannerBottomData, setBannerBottomData] = useState(null);
  const [gainersTableData, setGainersTableData] = useState(null);
  const [losersTableData, setLosersTableData] = useState(null);
  const [gainersTable1MinData, setGainersTable1MinData] = useState(null);
  const [tables3MinData, setTables3MinData] = useState(null);

  // API fallback data loading state
  const [isLoadingFallback, setIsLoadingFallback] = useState(false);

  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
    
    // Initialize socket connection
    const newSocket = io(API_URL, {
      transports: ['websocket', 'polling'],
      timeout: 10000,
    });

    newSocket.on('connect', () => {
      console.log('WebSocket connected');
      setIsConnected(true);
    });

    newSocket.on('disconnect', () => {
      console.log('WebSocket disconnected');
      setIsConnected(false);
    });

    newSocket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      setIsConnected(false);
      // Trigger API fallback
      loadFallbackData();
    });

    // Listen for all data updates
    newSocket.on('banner_top_data', (data) => {
      setBannerTopData(data);
    });

    newSocket.on('banner_bottom_data', (data) => {
      setBannerBottomData(data);
    });

    newSocket.on('gainers_table_data', (data) => {
      setGainersTableData(data);
    });

    newSocket.on('losers_table_data', (data) => {
      setLosersTableData(data);
    });

    newSocket.on('gainers_table_1min_data', (data) => {
      setGainersTable1MinData(data);
    });

    newSocket.on('tables_3min_data', (data) => {
      setTables3MinData(data);
    });

    setSocket(newSocket);

    // Cleanup on unmount
    return () => {
      newSocket.close();
    };
  }, []);

  // API fallback function
  const loadFallbackData = async () => {
    if (isLoadingFallback) return;
    
    setIsLoadingFallback(true);
    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
    
    try {
      // Load all data via API as fallback
      const [bannerTop, bannerBottom, gainersTable, losersTable, gainersTable1Min, tables3Min] = await Promise.all([
        fetch(`${API_URL}/api/component/top-banner-scroll`).then(r => r.json()).catch(() => null),
        fetch(`${API_URL}/api/component/bottom-banner-scroll`).then(r => r.json()).catch(() => null),
        fetch(`${API_URL}/api/component/gainers-table`).then(r => r.json()).catch(() => null),
        fetch(`${API_URL}/api/component/losers-table`).then(r => r.json()).catch(() => null),
        fetch(`${API_URL}/api/component/gainers-table-1min`).then(r => r.json()).catch(() => null),
        fetch(`${API_URL}/api/tables-3min`).then(r => r.json()).catch(() => null),
      ]);

      // Update state with fallback data
      if (bannerTop) setBannerTopData(bannerTop);
      if (bannerBottom) setBannerBottomData(bannerBottom);
      if (gainersTable) setGainersTableData(gainersTable);
      if (losersTable) setLosersTableData(losersTable);
      if (gainersTable1Min) setGainersTable1MinData(gainersTable1Min);
      if (tables3Min) setTables3MinData(tables3Min);

      console.log('Fallback data loaded via API');
    } catch (error) {
      console.error('Error loading fallback data:', error);
    } finally {
      setIsLoadingFallback(false);
    }
  };

  // Periodic fallback polling when WebSocket is disconnected
  useEffect(() => {
    let fallbackInterval;
    
    if (!isConnected) {
      // Poll API every 10 seconds when WebSocket is down
      fallbackInterval = setInterval(loadFallbackData, 10000);
    }

    return () => {
      if (fallbackInterval) {
        clearInterval(fallbackInterval);
      }
    };
  }, [isConnected]);

  const value = {
    socket,
    isConnected,
    bannerTopData,
    bannerBottomData,
    gainersTableData,
    losersTableData,
    gainersTable1MinData,
    tables3MinData,
    loadFallbackData,
    isLoadingFallback
  };

  return (
    <WebSocketContext.Provider value={value}>
      {children}
    </WebSocketContext.Provider>
  );
};
