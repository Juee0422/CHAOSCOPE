import { useState, useEffect } from "react";
import CrisisMap from "./components/CrisisMap";
import CrisisPanel from "./components/CrisisPanel";
import RiskGauge from "./components/RiskGauge";
import GlobalAlert from "./components/GlobalAlert";
import NewsFeed from "./components/NewsFeed";
import { fetchNews } from "./api/news";

import "./App.css";

function App() {

  const [news, setNews] = useState([]);

  useEffect(() => {

    const loadNews = async () => {
      const data = await fetchNews();
      setNews(data);
    };

    loadNews();

    const interval = setInterval(loadNews, 60000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="app">

      {/* TITLE */}

      <header className="title" >
        CHAOSCOPE
      </header>



      {/* LEFT STACKED DASHBOARD */}
<NewsFeed news={news} />
      <div className="dashboard">

        <GlobalAlert />

        <div className="gauges">

          <RiskGauge title="Wheat Price Index" value="$342.50" risk="high"
 />
  

        </div>

        <CrisisMap />

        <CrisisPanel />

        

      </div>

    </div>
  );
}

export default App;