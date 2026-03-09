function NewsFeed({ news }) {

  return (

    <div className="news-feed">

      <h2>Latest Crisis News</h2>

      {news.map((item, index) => (

        <div key={index} className="news-item">

          <strong>{item.title}</strong>

          <br/>

          <a href={item.url} target="_blank">
            Read full article
          </a>

        </div>

      ))}

    </div>

  );
}

export default NewsFeed;