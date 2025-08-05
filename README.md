# WebSocks - Real-Time Crypto Dashboard 🚀

A high-performance cryptocurrency dashboard with WebSocket integration for real-time price tracking and lightning-fast updates.

## ⚡ Key Features

### Real-Time WebSocket Integration
- **6x Faster Updates**: 5-second WebSocket updates vs 30-second traditional polling
- **Flask-SocketIO Backend**: Real-time data emission with automatic reconnection
- **React WebSocket Context**: Seamless frontend integration with fallback to REST API
- **Live Data Streaming**: All components receive real-time updates simultaneously

### Advanced Price Tracking
- **Dual Time Frames**: Separate 1-minute and 3-minute price change calculations
- **Independent Histories**: Distinct price tracking for accurate interval calculations
- **Dynamic Intervals**: Actual interval display (e.g., 1.4 min, 0.8 min) for transparency
- **Smart Data Formatting**: Consistent field naming across WebSocket and API endpoints

### Performance Optimizations
- **Concurrent API Calls**: ThreadPoolExecutor for faster Coinbase data fetching
- **Intelligent Caching**: Smart cache management for 3-minute data
- **Priority Coin Loading**: Major cryptocurrencies loaded first for speed
- **Background Processing**: Non-blocking data updates via daemon threads

## 🛠 Tech Stack

### Backend
- **Flask + Flask-SocketIO**: WebSocket server with real-time capabilities
- **Python 3.13**: Latest Python with improved performance
- **Coinbase Exchange API**: Public market data (no API keys required)
- **Concurrent.futures**: Parallel processing for faster API calls

### Frontend
- **React 18**: Modern React with hooks and context
- **Vite**: Lightning-fast development and build tool
- **Socket.IO Client**: WebSocket client with automatic reconnection
- **Tailwind CSS**: Utility-first styling framework

## 📊 Data Flow Architecture

```
Coinbase API → Python Backend → WebSocket Emission → React Frontend
     ↓              ↓                    ↓               ↓
Price Data → Processing & Calc → Real-time Updates → Live Tables
     ↓              ↓                    ↓               ↓
  50 symbols → 1min + 3min tracking → 5sec intervals → Instant UI
```

## 🚀 Quick Start

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python app.py
# Server starts on http://localhost:5003 (auto-discovers available ports)
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

## 📈 Real-Time Components

### 1-Minute Gainers Table
- Ultra-fast price change detection
- Perfect for day trading and scalping
- Updates every 10 seconds via WebSocket

### 3-Minute Gainers/Losers Tables
- Medium-term trend analysis
- Filtered for significant moves (>0.01%)
- Updates every 5 seconds via WebSocket

### Banner Scrollers
- Top banner: 1-hour price changes
- Bottom banner: Volume-based rankings
- Continuous scrolling with live data

## 🔧 Configuration

### Environment Variables
```bash
# Backend (.env)
PORT=5003
CACHE_TTL=60
INTERVAL_MINUTES=3
UPDATE_INTERVAL=5
MAX_COINS_PER_CATEGORY=15

# Frontend (.env)
VITE_API_URL=http://localhost:5003
```

### WebSocket Events
```javascript
// Emitted events
'banner_top_data'
'banner_bottom_data'
'gainers_table_data'
'losers_table_data'
'gainers_table_1min_data'
'tables_3min_data'
```

## 🎯 API Endpoints

### WebSocket Endpoints
- `/socket.io/` - Main WebSocket connection

### Individual Component Endpoints
- `/api/component/gainers-table` - 3-minute gainers
- `/api/component/losers-table` - 3-minute losers
- `/api/component/gainers-table-1min` - 1-minute gainers
- `/api/component/top-banner-scroll` - 1-hour price changes
- `/api/component/bottom-banner-scroll` - Volume rankings

### Legacy REST Endpoints
- `/api/crypto` - Combined data (3-minute)
- `/api/banner-top` - Top banner data
- `/api/banner-bottom` - Bottom banner data

## 📱 Responsive Design

- **Mobile-First**: Optimized for all screen sizes
- **Tailwind CSS**: Consistent styling across components
- **Dark Theme**: Modern dark interface
- **Smooth Animations**: CSS transitions for live updates

## 🔄 Data Consistency

### Field Naming Standards
```json
{
  "symbol": "BTC-USD",
  "current_price": 45000.00,
  "price_change_percentage_3min": 2.34,
  "initial_price_3min": 43975.00,
  "actual_interval_minutes": 3.2
}
```

### Separate Tracking Systems
- **3-minute data**: `price_history` with 3-minute intervals
- **1-minute data**: `price_history_1min` with 1-minute intervals
- **24-hour data**: For banner components with hourly estimates

## 🚦 Error Handling

### WebSocket Reliability
- Automatic reconnection on disconnect
- Fallback to REST API when WebSocket fails
- Connection status monitoring
- Graceful degradation

### API Resilience
- Timeout handling (10-second default)
- Retry logic for failed requests
- Data validation and error logging
- Graceful error responses

## 📊 Performance Metrics

### Speed Improvements
- **API Response**: ~500ms average (concurrent calls)
- **WebSocket Updates**: 5-second intervals
- **Data Processing**: <100ms per update cycle
- **Frontend Rendering**: React optimized re-renders

### Resource Usage
- **Memory**: Efficient deque-based price history
- **CPU**: Multi-threaded processing
- **Network**: Optimized payload sizes
- **Storage**: No persistent storage required

## 🔒 Security Features

- **CORS Configuration**: Environment-based origin control
- **Input Validation**: All API inputs validated
- **Error Sanitization**: No sensitive data in error messages
- **Rate Limiting**: Built-in Flask protections

## 🐛 Debugging

### Backend Logs
```bash
# Enable debug mode
DEBUG=true python app.py

# Check WebSocket connections
# Monitor price history sizes
# Validate data formatting
```

### Frontend Debug
```javascript
// WebSocket connection status
console.log(socket.connected);

// Data flow monitoring
console.log(cryptoData);
```

## 🚀 Deployment

### Production Checklist
- [ ] Set production environment variables
- [ ] Configure proper CORS origins
- [ ] Use production WSGI server (gunicorn)
- [ ] Set up reverse proxy (nginx)
- [ ] Enable SSL/TLS certificates
- [ ] Configure monitoring and logging

### Docker Support
```dockerfile
# Backend
FROM python:3.13-slim
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5003
CMD ["python", "app.py"]

# Frontend
FROM node:18-alpine
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
```

## 📈 Future Enhancements

- [ ] Chart visualization with real-time updates
- [ ] User watchlists with WebSocket notifications
- [ ] Advanced filtering and sorting options
- [ ] Portfolio tracking integration
- [ ] Mobile app with React Native
- [ ] Redis caching for horizontal scaling

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Coinbase Exchange API** for reliable market data
- **Flask-SocketIO** for seamless WebSocket integration
- **React & Vite** for modern frontend development
- **Tailwind CSS** for rapid UI development

---

**WebSocks** - Where crypto data meets real-time speed! 🚀💎

GitHub: https://github.com/tgpetrie/websocks
