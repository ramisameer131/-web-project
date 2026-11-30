export default function About() {
  return (
    <main className="container about-page">
      <p className="eyebrow">A LITTLE ABOUT US</p>
      <h1>Stories bring us together.</h1>
      <p className="about-lead">CineScope is a student React SPA prototype created to make discovering movies simple and enjoyable.</p>
      <div className="about-panel">
        <h2>What you can do</h2>
        <ul>
          <li>Browse a collection of sample movie records.</li>
          <li>Search titles and filter by genre.</li>
          <li>Sort movies by rating, title, or release year.</li>
          <li>Navigate between pages without reloading the browser.</li>
        </ul>
      </div>
      <div className="team-panel">
        <h2>Project team</h2>
        <p>Names and University Number :</p>
        <ul>
          <li>RAMI SAMIR ABDELAZIZ SHTEWY - 2434569</li>
          <li>AMRO MUTAZ ZUHAIR MURAD - 2431615</li>
        </ul>
      </div>
    </main>
  )
}